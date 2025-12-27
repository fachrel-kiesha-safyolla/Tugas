class Guitar {
  constructor(serialNumber, price, builder, model, type, backWood, topWood) {
    this.serialNumber = serialNumber; 
    this.price = price;               
    this.builder = builder;           
    this.model = model;               
    this.type = type;                 
    this.backWood = backWood;         
    this.topWood = topWood;           
  }

  getSerialNumber() {
    return this.serialNumber;
  }

  getPrice() {
    return this.price;
  }

  getBuilder() {
    return this.builder;
  }

  getModel() {
    return this.model;
  }

  getType() {
    return this.type;
  }

  getBackWood() {
    return this.backWood;
  }

  getTopWood() {
    return this.topWood;
  }

  setPrice(newPrice) {
    this.price = newPrice;
  }
}

class Inventory {
  constructor() {
    this.guitars = [];
  }
  addGuitar(serialNumber, price, builder, model, type, backWood, topWood) {
    const newGuitar = new Guitar(serialNumber, price, builder, model, type, backWood, topWood);
    this.guitars.push(newGuitar);
    console.log(`Gitar dengan serial ${serialNumber} berhasil ditambahkan.`);
  }

  
  getGuitar(serialNumber) {
    const foundGuitar = this.guitars.find(guitar => guitar.getSerialNumber() === serialNumber);
    return foundGuitar;
  }

  search(idealGuitar) {
    const match = this.guitars.find(guitar => {

      const builderMatch = idealGuitar.getBuilder() === guitar.getBuilder();
      const modelMatch = idealGuitar.getModel() === guitar.getModel();
      const typeMatch = idealGuitar.getType() === guitar.getType();
      const backWoodMatch = idealGuitar.getBackWood() === guitar.getBackWood();
      const topWoodMatch = idealGuitar.getTopWood() === guitar.getTopWood();

      return builderMatch && modelMatch && typeMatch && backWoodMatch && topWoodMatch;
    });

    return match; 
  }
}

console.log("--- Aplikasi Inventaris Rick ---");

const myInventory = new Inventory();

myInventory.addGuitar("V95693", 1499.95, "Fender", "Stratocaster", "electric", "Alder", "Alder");
myInventory.addGuitar("V9512", 1549.95, "Fender", "Stratocaster", "electric", "Alder", "Alder");
myInventory.addGuitar("G3425", 2100.00, "Gibson", "Les Paul", "electric", "Mahogany", "Maple");
myInventory.addGuitar("M234", 899.00, "Martin", "D-18", "acoustic", "Mahogany", "Adirondack");

console.log("\n--- Mengambil gitar berdasarkan Serial Number ---");
const foundBySerial = myInventory.getGuitar("G3425");
if (foundBySerial) {
    console.log("Ditemukan: " + foundBySerial.getBuilder() + " " + foundBySerial.getModel() + ", Harga: $" + foundBySerial.getPrice());
} else {
    console.log("Gitar dengan serial tersebut tidak ditemukan.");
}


console.log("\n--- Mencari berdasarkan spesifikasi ---");

const erinsIdealGuitar = new Guitar("", 0, "Fender", "Stratocaster", "electric", "Alder", "Alder");

const searchResult = myInventory.search(erinsIdealGuitar);

if (searchResult) {
  console.log("Hore! Kami menemukan gitar yang cocok untuk Erin:");
  console.log(`Serial Number: ${searchResult.getSerialNumber()}`);
  console.log(`Builder: ${searchResult.getBuilder()}`);
  console.log(`Model: ${searchResult.getModel()}`);
  console.log(`Harga: $${searchResult.getPrice()}`);
} else {
  console.log("Maaf, kami tidak memiliki gitar yang sesuai dengan spesifikasi tersebut saat ini.");
}