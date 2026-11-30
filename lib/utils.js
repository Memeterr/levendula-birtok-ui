export function findMatchingProducts(cmsArr1, dynamoArr2) {
  const matchingElements = [];
  if (!Array.isArray(cmsArr1) || !Array.isArray(dynamoArr2)) {
    return matchingElements;
  }

  for (const item1 of dynamoArr2) {
    for (const item2 of cmsArr1) {
      if (item1.uniqueName === item2.uniqueName) {
        matchingElements.push({
          id: item1.id,
          name: item1.name,
          quantity: item1.quantity,
          price: item1.price,
          category: item1.category,
          shortDescription: item2.shortDescription,
          longDescription: item2.longDescription,
          useCases: item2.useCases,
          img: item2.img.url,
          imgAlt: item2.imgAlt,
          isFlipped: false,
          isHighlighted: item1.isHighlighted,
          popularityScore: item1.popularityScore,
        });
        break; // Break the inner loop once a match is found
      }
    }
  }

  return matchingElements;
}

export function pairProductsWithCMS(cmsArr1, dynamoArr2) {
  if (!Array.isArray(dynamoArr2)) {
    return [];
  }
  if (!Array.isArray(cmsArr1)) {
    return dynamoArr2;
  }
  const cmsArr1Names = new Map(
    cmsArr1.map((e) => [
      e.uniqueName,
      {
        shortDescription: e.shortDescription,
        longDescription: e.longDescription,
        img: { url: e.img.url },
        imgAlt: e.imgAlt,
        useCases: e.useCases,
      },
    ]),
  );

  dynamoArr2.forEach((product) => {
    const current = cmsArr1Names.get(product.uniqueName);
    if (current !== undefined) {
      product["shortDescription"] = current.shortDescription;
      // Object.defineProperty(
      //   product,
      //   "longDescription",
      //   current.longDescription,
      // );
      product.longDescription = current.longDescription;
      product.img = { url: current.img.url };
      product.imgAlt = current.imgAlt;
      product.useCases = current.useCases;
    }
  });
  // console.log(dynamoArr2);

  return dynamoArr2;
}

export function mapPacketaPickupPoints(array) {
  return array.map((item, index) => ({
    id: index,
    operator_id: item.id,
    name: item.name,
    findme: item.directions,
    address: `${item.zip} ${item.city}, ${item.street}`,
  }));
}

export function pairCarriers(arr1, arr2) {
  const pairs = [];

  for (const item1 of arr1) {
    for (const item2 of arr2) {
      if (item1.uniqueName === item2.uniqueName) {
        pairs.push({
          id: item1.id,
          name: item2.name,
          value: item2.uniqueName,
          price: item2.price,
          logo: item1.logo,
          width: item1.width,
        });
        break; // Break the inner loop once a match is found
      }
    }
  }

  return pairs;
}
