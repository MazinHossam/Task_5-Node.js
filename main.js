const { json } = require('body-parser')
const express=require('express')
const connection =require('./src/database/connection')
const app=express()
const { Server } = require('http')
const port=3000
const fs=require('node:fs')

app.use(express.json())



// app.post('/auth/signup',(req,res)=>{
//     let {name,email,password}=req.body
//     connection.query(`INSERT INTO  users ( name, email, PASSWORD) VALUES ('${name}','${email}','${password}')`,(err,result)=>{
//         if(err){
//             console.log(err)
        
//         }
//              else{
//             console.log(result)
//         }
       
//     }) 
// })
// app.get('/getUserbyid/:id',(req,res)=>{
//     let {id}=req.params
//     connection.query(`SELECT name,email , id from users where id =${id}`, (err,result)=>{
//         if(err){
//             console.log(err)
//             res.json({massege:"some thing is wrong "})
//         }else{
//             console.log(result)
//         if(result.length>0){
//                 res.json(result)
//         }else{
//              res.json({massege:"user is not defind "})
//         }
//         }
//     })
// })



//q1

app.post('/addcolumn',(req,res)=>{
    const {namecoulmn}=req.body
connection.query(`ALTER TABLE products ADD COLUMN ${namecoulmn} varchar(255)`,(err,result)=>{
    if(err){
        console.log(err)
        res.json({massege:"some thing is wrong or this coulmn already added "})
    }else{
        res.json({massege:`added ${namecoulmn} coulmn  success `},result)
    }
})
})

//q2
app.delete('/deletecolumn',(req,res)=>{
        const {namecoulmn}=req.body
connection.query(`ALTER TABLE products DROP COLUMN ${namecoulmn} `,(err,result)=>{
    if(err){
        console.log(err)
        res.json({massege:"some thing is wrong or already deleted"})
    }else{
        res.json({massege:`deleted ${namecoulmn} coulmn  success `},result)
    }
})
})

//q3
app.patch('/changContact',(req,res)=>{
    connection.query(`ALTER TABLE Suppliers MODIFY ContactNumber VARCHAR(15)`,(err,result)=>{
        if(err){
            console.log(err)
            res.json({massege:"some thing is wrong "})
        }else{
            res.json(result)
        }
    })
})
//q4
app.patch('/notnull',(req,res)=>{
    connection.query(`ALTER TABLE products MODIFY ProductName VARCHAR(255) NOT NULL`,(err,result)=>{
        if(err){
            console.log(err)
            res.json({massege:"some thing is wrong "})
        }else{
            res.json(result)
        }
    })
})
//q6
app.post('/addSupplier',(req,res)=>{
    const {nameSub,num}=req.body
    connection.query(`INSERT INTO suppliers( SupplierName , ContactNumber) VALUES ('${nameSub}',${num})`,(err,result)=>{
        if(err){
              console.log(err)
            res.json({massege:"some thing is wrong "})
        }else{
             res.json({massege:`Added ${nameSub} and ${num} success `},result)
        }
    })
})
//q b
app.post('/AddProducts',(req,res)=>{
    const {ProductName,Price,StockQuantity,SupplierID}=req.body
    connection.query (`INSERT INTO products( ProductName, Price, StockQuantity, SupplierID ) VALUES ('${ProductName}', ${Price}, ${StockQuantity}, ${SupplierID})`,(err,result)=>{
        if(err){
            console.log(err)
              res.json({massege:"some thing is wrong "})
        }else{
              res.json({massege:`Added ${ProductName} & ${Price} & ${StockQuantity} and ${SupplierID} success `},result)
        }
    })
})

//q c
app.post('/Addsale',(req,res)=>{
    const {ProductID,QuantitySold,SaleDate}=req.body
    connection.query(`INSERT INTO sales( ProductID, QuantitySold, SaleDate) VALUES (${ProductID},${QuantitySold},'${SaleDate}' ); `,(err,result)=>{
        if(err){
                    console.log(err)
              res.json({massege:"some thing is wrong "})
        }else{
              res.json({massege:`Added ${ProductID} & ${QuantitySold} and ${SaleDate} success `},result)
        
        }
    })
  
})
//q7
app.patch('/updatePrice',(req,res)=>{
const {ProductName,Price}=req.body
connection.query(`UPDATE products SET Price = ${Price} WHERE ProductName = '${ProductName}';`,(err,result)=>{

    if(err){
                  console.log(err)
              res.json({massege:"some thing is wrong "})
    }else{
         res.json({massege:"Updated success"},result)
    }
})

})
//q8
app.delete('/deleteProduct',(req,res)=>{
const {ProductName}=req.body
connection.query(`DELETE FROM products WHERE ProductName = '${ProductName}';`,(err,result)=>{

    if(err){
                  console.log(err)
              res.json({massege:"some thing is wrong "})
    }else{
         res.json({massege:"DELETED success"},result)
    }
})

})
//q9
 
app.get('/products/totalSold',(req,res)=>{
connection.query(`SELECT  p.ProductName, SUM(s.QuantitySold) AS TotalSold FROM Sales s JOIN 
Products p ON s.ProductID = p.ProductID
GROUP BY p.ProductName;`,(err,result)=>{
    if(err){
                  console.log(err)
              res.json({massege:"some thing is wrong "})
    }else{
         res.json(result)
    }
})

})
//q10
 app.get('/products/highestStock',(req,res)=>{
connection.query(`SELECT * FROM Products WHERE StockQuantity = (SELECT MAX(StockQuantity) FROM Products);`,(err,result)=>{
    if(err){
                  console.log(err)
              res.json({massege:"some thing is wrong "})
    }else{
         res.json(result)
    }
})

})
//q11
 app.get('/searchSub',(req,res)=>{
    const {nameSub}=req.body
connection.query(`SELECT * FROM Suppliers WHERE SupplierName LIKE '${nameSub}%';`,(err,result)=>{
    if(err){
                  console.log(err)
              res.json({massege:"some thing is wrong "})
    }else{
         res.json(result)
    }
})

})
//q12
 app.get('/neverSale',(req,res)=>{
connection.query(`SELECT p.* FROM Products p LEFT JOIN Sales s ON p.ProductID = s.ProductID WHERE s.ProductID IS NULL;;`,(err,result)=>{
    if(err){
             console.log(err)
              res.json({massege:"some thing is wrong "})
    }else{
         res.json(result)
    }
})

})
//q13
 app.get('/allSales',(req,res)=>{
connection.query(`SELECT s.salesID, p.ProductName, s.SaleDate, s.QuantitySold FROM Sales s JOIN Products p ON s.ProductID = p.ProductID;
;`,(err,result)=>{
    if(err){
             console.log(err)
              res.json({massege:"some thing is wrong "})
    }else{
         res.json(result)
    }
})

})
//q14
app.get('/createStoreManager', (req, res) => {
  connection.query(` CREATE USER IF NOT EXISTS 'store_manager'@'localhost' IDENTIFIED BY '123456';`, (err) => {
    if (err) {
      console.log(err);
      return res.json({ message: "Error creating " });
    }
    connection.query(`GRANT SELECT, INSERT, UPDATE ON *.* TO 'store_manager'@'localhost';`, (err) => {
      if (err) {
        console.log(err);
        return res.json({ message: "Error granting privileges" });
      }
      connection.query(`FLUSH PRIVILEGES;`, (err) => {
        if (err) {
          console.log(err);
          return res.json({ message: "Error flushing privileges" });
        }

        res.json({ message: "store_manager created successfully" });
      });
    });
  });

});
//q15
app.get('/revokeUpdateStoreManager', (req, res) => {

  connection.query(`REVOKE UPDATE ON *.* FROM 'store_manager'@'localhost';`, (err) => {
    if (err) {
      console.log(err);
      res.json({ message: "some thing is wrong" });
    } else {
      connection.query(`FLUSH PRIVILEGES;`, (err) => {
        if (err) {
          console.log(err);
          res.json({ message: "somthing is wrong" });
        } else {
          res.json({ message: "UPDATE permission revoked successfully store_manager" });
        }
      });
    }
  });

});
//q16
app.delete('/grantDelete', (req, res) => {

  connection.query(
    `GRANT DELETE ON store.Sales TO 'store_manager'@'localhost';`,
    (err) => {
      if (err) {
        console.log(err);
        return res.json({ message: "something is wrong" });
      }

      connection.query(`FLUSH PRIVILEGES;`, (err) => {
        if (err) {
          console.log(err);
          return res.json({ message: "something is wrong2" });
        }

        res.json({ message: "DELETE granted on Sales table" });
      });
    }
  );

});



app.listen(port,()=>{
     console.log("server is running")
})

