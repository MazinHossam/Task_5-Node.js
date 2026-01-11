const mysql=require('mysql2')




const connection = mysql.createConnection({
user : 'root',
password : 'root',
host : 'localhost',
database:'store',
port : 3306
})
connection.connect((err)=>{
    if(err){
        console.log(err)
    }else{
        console.log("tamam")
    }
})

module.exports = connection