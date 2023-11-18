export function findMatchingProducts(cmsArr1, dynamoArr2) {
  const matchingElements = [];

  for (const item1 of cmsArr1) {
    for (const item2 of dynamoArr2) {
      if (item1.uniqueName === item2.uniqueName) {
        matchingElements.push({
          id: item2.id,
          name: item2.name,
          quantity: item2.quantity,
          price: item2.price,
          category: item2.category,
          shortDescription: item1.shortDescription,
          longDescription: item1.longDescription,
          useCases: item1.useCases,
          img: item1.img.url,
          imgAlt: item1.imgAlt,
          isFlipped: false,
          isHighlighted: item2.isHighlighted,
          popularityScore: item2.popularityScore,
        });
        break; // Break the inner loop once a match is found
      }
    }
  }

  return matchingElements;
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
