import { gql, GraphQLClient } from "graphql-request";
import { BASE_URL } from "../utils/const";
import { mapPacketaPickupPoints } from "./utils";
import adminApi from "./admin-api";

const REQUEST_TIMEOUT_MS = 30000;

async function fetchList(path) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const response = await fetch(`${BASE_URL}${path}`, {
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`${path} responded with ${response.status}`);
    }
    const data = await response.json();
    if (!Array.isArray(data)) {
      throw new Error(`${path} did not return a list`);
    }
    return data;
  } finally {
    clearTimeout(timer);
  }
}

async function fetchListOrEmpty(path) {
  try {
    return await fetchList(path);
  } catch (error) {
    console.error(error);
    return [];
  }
}

export async function loadProducts() {
  return fetchListOrEmpty("/v1/products");
}

export async function loadOrders() {
  const { data } = await adminApi.get("/v1/orders");
  return data;
}

export async function loadCarriers() {
  return fetchListOrEmpty("/v1/carriers");
}

const pickupPointSources = {
  mpl: { path: "/v1/mpl/boxes" },
  foxpost: { path: "/v1/foxpost/boxes" },
  packeta: { path: "/v1/packeta/boxes", map: mapPacketaPickupPoints },
};

const pickupPointRequests = new Map();

export const PICKUP_POINT_CARRIERS = Object.keys(pickupPointSources);

// Each list is downloaded at most once per page load; a failed request is
// forgotten so that the next call retries. Rejects when loading fails.
export function loadPickupPoints(carrier) {
  if (!pickupPointRequests.has(carrier)) {
    const { path, map } = pickupPointSources[carrier];
    const request = fetchList(path)
      .then((data) => (map ? map(data) : data))
      .catch((error) => {
        pickupPointRequests.delete(carrier);
        throw error;
      });
    pickupPointRequests.set(carrier, request);
  }
  return pickupPointRequests.get(carrier);
}

// programs {
//   title
//   body {
//     html
//   }
//   buttonText
//   img {
//     url
//   }
//   imgAlt
//   serviceId
// }
// services {
//   title
//   body {
//     html
//   }
//   buttonText
//   buttonLink
//   buttonHide
//   img {
//     url
//   }
//   imgAlt
//   divId
// }
// aboutUsContents {
//   id
//   title
//   body {
//     html
//   }
//   img {
//     url
//   }
//   imgAlt
// }
// articles {
//   title
//   link
// }
// harvestInfos {
//   title
//   body {
//     html
//   }
//   imgAlt
//   img {
//     url
//   }
// }
// paymentInstructions {
//   id
//   step
//   text
// }

export async function loadProductCMS() {
  const GET_CMS_DATA = gql`
    query GetCmsData {
      products(first: 100) {
        id
        uniqueName
        name
        useCases {
          html
        }
        consumable
        img {
          url
        }
        imgAlt
        shortDescription
        longDescription {
          html
        }
      }
    }
  `;

  const endpoint =
    "https://api-eu-central-1-shared-euc1-02.hygraph.com/v2/clly8aa3v1m3m01ugaxzrhs6z/master";

  const graphQLClient = new GraphQLClient(endpoint, {
    headers: {
      authorization: `Bearer ${process.env.NEXT_PUBLIC_HYGRAPH_AUTH_TOKEN}`,
    },
  });

  let data;
  try {
    data = await graphQLClient.request(GET_CMS_DATA);
  } catch (error) {
    console.log(error);
    data = { products: [] };
  }

  return data;
}
