import { gql, GraphQLClient } from "graphql-request";
import { BASE_URL } from "../utils/const";

export async function loadProducts() {
  let response;
  try {
    response = await fetch(`${BASE_URL}/v1/products`);
    response = await response.json();
  } catch (error) {
    response = [];
  }
  return response;
}

export async function loadOrders() {
  let response;
  try {
    response = await fetch(`${BASE_URL}/v1/orders`);
    response = await response.json();
  } catch (error) {
    response = [];
  }
  return response;
}

export async function loadFoxpostPickupPoints() {
  let response;
  try {
    response = await fetch(`${BASE_URL}/v1/foxpost/boxes`);
    response = await response.json();
  } catch (error) {
    response = [];
  }
  return response;
}

export async function loadPacketaPickupPoints() {
  let response;
  try {
    response = await fetch(`${BASE_URL}/v1/packeta/boxes`);
    response = await response.json();
  } catch (error) {
    response = [];
  }
  return response;
}

export async function loadMplPickupPoints() {
  let response;
  try {
    response = await fetch(`${BASE_URL}/v1/mpl/boxes`);
    response = await response.json();
  } catch (error) {
    response = [];
  }
  return response;
}

export async function loadCarriers() {
  let response;
  try {
    response = await fetch(`${BASE_URL}/v1/carriers`);
    response = await response.json();
  } catch (error) {
    response = [];
  }
  return response;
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
