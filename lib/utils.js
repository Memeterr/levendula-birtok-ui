export function findMatchingProducts(cmsArr1, dynamoArr2) {
  const matchingElements = [];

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
  // let final = dynamoArr2.map((item1) => {
  //   return Object.assign(
  //     item1,
  //     cmsArr1.find((item2) => {
  //       return item1.uniqueName === item2.uniqueName;
  //     }),
  //   );
  // });
  // console.log(final); //TODO test

  return dynamoArr2.map((data) => ({
    ...data,
    ...cmsArr1.find((newData) => newData.uniqueName === data.uniqueName), //TODO fix name is from CMS, should be the one from dynamodb, or are those not yet in db?
  }));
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
