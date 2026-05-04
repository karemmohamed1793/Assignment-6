import express from "express";
import mysql2 from "mysql2";
const app = express();
const port = 3000;

const connection = mysql2.createConnection({
  host: "localhost",
  port: 3306,
  user: "root",
  password: "",
  database: "shop",
});

//test connection
/*connection.connect((err) => {
  if (err) {
    console.log(`Connection Failed *_* \n${err}`);
    return;
  }
  console.log("Connection Success ^_^");
});
*/

//creat Table Suppliers
/*
connection.execute(
  `CREATE TABLE Suppliers(
        SupplierID INT PRIMARY KEY AUTO_INCREMENT , 
        SupplierName VARCHAR(255),
        ContactNumber VARCHAR(255)
    );`,
  (err, result) => {
    if (err) {
      console.log(`error:${err}`);

      return;
    }
    console.log("Table created successfully");
    return;
  },
);
*/

//creat Table Products
/*
connection.execute(
  `CREATE TABLE Products (
        ProductID INT PRIMARY KEY AUTO_INCREMENT , 
        ProductName VARCHAR(255), 
        Price decimal,
        StockQuantity INT,
        SupplierID INT, 
        FOREIGN KEY (SupplierID) REFERENCES Suppliers(SupplierID));`,
  (err, result) => {
    if (err) {
      console.log(`error:${err}`);
      return;
    }
    console.log("Table created successfully");
    return;
  },
);
*/

//creat Table Sales
/*
connection.execute(
  `CREATE TABLE Sales(
        SaleID INT PRIMARY KEY AUTO_INCREMENT , 
        ProductID INT,
        FOREIGN KEY (ProductID) REFERENCES Products(ProductID),
        QuantitySold VARCHAR(255),
        SaleDate date
    );`,
  (err, result) => {
    if (err) {
      console.log(`error:${err}`);
      return;
    }
    console.log("Table created successfully");
    return;
  },
);
*/

//2-Add a column “Category” to the Products table.
/*
connection.execute(`ALTER TABLE products ADD COLUMN Category VARCHAR(30);`,(err, result) => {
    if (err) {
      console.log(`error:${err}`);
      return;
      }
      console.log("COLUMN Category Added");
      return;
})
*/

//3-Remove the “Category” column from Products.
/*
connection.execute(`ALTER TABLE products DROP COLUMN Category;`,(err, result) => {
    if (err) {
      console.log(`error:${err}`);
      return;
      }
      console.log("COLUMN Category Deleted");
      return;
})
*/

//4-Change “ContactNumber” column in Suppliers to VARCHAR (15).
/*
connection.execute(`ALTER TABLE Suppliers MODIFY COLUMN ContactNumber VARCHAR(15);`,(err, result) => {
    if (err) {
      console.log(`error:${err}`);
      return;
      }
      console.log("COLUMN “ContactNumber” Changed");
      return;
})
*/

//5-Add a NOT NULL constraint to ProductName.
/*
connection.execute(`ALTER TABLE products MODIFY COLUMN ProductName VARCHAR(255) NOT NULL;`,(err, result) => {
    if (err) {
      console.log(`error:${err}`);
      return;
      }
      console.log("COLUMN ProductName MODIFIED");
      return;
})
*/

//6-Perform Basic Inserts.
//A-Add a supplier with the name 'FreshFoods' and contact number '01001234567'
/*
connection.execute(`INSERT INTO suppliers (suppliers.SupplierName , suppliers.ContactNumber ) VALUES ( 'FreshFoods', '01001234567')`,(err, result) => {
    if (err) {
      console.log(`error:${err}`);
      return;
      }
      console.log("Supplier Added");
      return;
})
*/

//B-Insert the following three products, all provided by 'FreshFoods':
/*
connection.execute(
  `INSERT INTO products (products.ProductName , products.Price , products.StockQuantity, products.SupplierID ) VALUES 
   ('Milk',15.00,50,1),('Bread',10.00,30,1),('Eggs',20.00,40,1);`,
  (err, result) => {
    if (err) {
      console.log(`error:${err}`);
      return;
    }
    console.log("Products are Added");
    return;
  },
);
*/

//C-Add a record for the sale of 2 units of 'Milk' made on '2025-05-20'
/*
connection.execute(`INSERT INTO sales(sales.ProductID, sales.QuantitySold, sales.SaleDate) VALUES (1,2,"2025-05-20")`,(err, result) => {
    if (err) {
      console.log(`error:${err}`);
      return;
      }
      console.log("Sales Added");
      return;
})
*/

//7-Update the price of 'Bread' to 25.00.
/*
connection.execute(`UPDATE products SET products.Price =25.00 WHERE ProductName = "Bread"`,(err, result) => {
    if (err) {
      console.log(`error:${err}`);
      return;
      }
      console.log("Bread New Price is 25.00");
      return;
})
*/

//8-Delete the product 'Eggs'.
/*
connection.execute(`DELETE FROM products WHERE products.ProductName = "Eggs"`,(err, result) => {
    if (err) {
      console.log(`error:${err}`);
      return;
      }
      console.log("Eggs Deleted");
      return;
})
*/

//9-Retrieve the total quantity sold for each product.
/*
connection.execute(`SELECT sales.ProductID ,SUM(sales.QuantitySold) AS total_Quantity FROM sales GROUP BY sales.ProductID`,(err, result) => {
    if (err) {
      console.log(`error:${err}`);
      return;
      }
      console.log(result);
      return;
})
*/

//10-Get the product with the highest stock.
/*
connection.execute(`SELECT products.ProductName, MAX(products.StockQuantity) AS Highest_Stock FROM products`,(err, result) => {
    if (err) {
      console.log(`error:${err}`);
      return;
      }
      console.log(result);
      return;
})
*/

//11-Find suppliers with names starting with 'F'.
/*
connection.execute(`SELECT suppliers.SupplierName FROM suppliers WHERE suppliers.SupplierName LIKE "F%"`,(err, result) => {
    if (err) {
      console.log(`error:${err}`);
      return;
      }
      console.log(result);
      return;
})
*/

//12- Show all products that have never been sold.
/*
connection.execute(`SELECT products.ProductID ,products.ProductName FROM products,sales WHERE products.ProductID <> sales.ProductID`,(err, result) => {
    if (err) {
      console.log(`error:${err}`);
      return;
      }
      console.log(result);
      return;
})
*/

//13-Get all sales along with product name and sale date.
/*
connection.execute(`SELECT sales.ProductID AS sales_ID ,products.ProductName , sales.SaleDate FROM products,sales WHERE products.ProductID = sales.ProductID`,(err, result) => {
    if (err) {
      console.log(`error:${err}`);
      return;
      }
      console.log(result);
      return;
})
*/

//14-Create a user “store_manager” and give them SELECT, INSERT, and UPDATE permissions on all tables.
/*
connection.execute(`CREATE USER 'store_manager'@'localhost' IDENTIFIED BY '123';`,(err, result) => {
    if (err) {
      console.log(`error:${err}`);
      return;
      }
      console.log("User Added successfully ^_^");
      return;
})
*/

//give permissions to the user
/*
connection.execute(`GRANT SELECT, INSERT, UPDATE ON *.* TO 'store_manager'@'localhost';`,(err, result) => {
    if (err) {
      console.log(`error:${err}`);
      return;
      }
      console.log("permissions are given ^_^");
      return;
})
*/

//15-Revoke UPDATE permission from “store_manager”
/*
connection.execute(`REVOKE UPDATE ON *.* FROM 'store_manager'@'localhost';`,(err, result) => {
    if (err) {
      console.log(`error:${err}`);
      return;
      }
      console.log("Update is REVOKE");
      return;
})
*/

//16-Grant DELETE permission to “store_manager” only on the Sales table.
/*
connection.execute(`GRANT DELETE ON Sales TO 'store_manager'@'localhost';`,(err, result) => {
    if (err) {
      console.log(`error:${err}`);
      return;
      }
      console.log("permission is given ^_^");
      return;
})
*/


/*
app.listen(port, (req, res) => {
  console.log(`welcome to port ${port}`);
});
*/