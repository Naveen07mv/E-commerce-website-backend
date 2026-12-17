const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose')
const dns = require('dns')
require('dotenv').config();
const PORT = process.env.PORT;
dns.setServers(['8.8.8.8', '1.1.1.1'])
const app = express();
app.use(cors());
app.listen(PORT, () => console.log("Server running " + PORT));
mongoose.connect(process.env.MONGO_URI)
    .then(() => { console.log("connected") })
    .catch((e) => { console.log(e) })



const productSchema = mongoose.model("product", {
    productID: String,
    name: String,
    price: String,
    status: String,
});
app.use(express.json())
app.post('/addproduct', async (req, res) => {
    const newItem = await productSchema.create(req.body)
    res.json(newItem)
    console.log(req.body)
})
app.get("/showproduct",async (req,res)=>{
  const add=await productSchema.find()
  res.send(add)
})    
app.delete("/deleteproduct/:id", async (req,res) => {
    const data = await productSchema.findByIdAndDelete(req.params.id)
    res.json(data)
})

app.put("/editproduct/:id", async (req,res) => {
    const data = await productSchema.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    )
    res.json(data)
})
// const productsaveSchema = new mongoose.Schema(
//     {
//         name: String,
//         price: Number,
//         id: Number,
//         status: String
//     }
// )
// const productsave = mongoose.model("saveproduct", productsaveSchema)
// app.use(express.json())
// app.post('/saveproduct', (req, res) => {
//     const newdata = productsave.create(req.body)
//     res.json(newdata)
//     console.log(req.body)
// })

// app.get('/saveproduct', async (req, res) => {
//     const getdata = await productsave.find()
//     res.send(getdata)
// })

// app.get('/saveproduct/:id', async (req, res) => {
//     const getdata = await productsave.findOne({ id: req.params.id })
//     res.send(getdata)
// })

// app.put('/saveproduct/:id', async (req, res) => {
//     const getdata = await productsave.findOneAndUpdate(
//         { id: req.params.id },
//         req.body,
//         {new:true}
//     )
//     res.send(getdata)
// })

// app.delete('/saveproduct/:id', async (req, res) => {
//     const getdata = await productsave.findOneAndDelete(
//         { id: req.params.id },
//     )
//     res.send(getdata)
// })



// const songs = mongoose.model("songs", { name: String })


// const userSchema = mongoose.model("userdata", {
//     ID: String,
//     name: String,
//     email: String,
//     password: String,

// })
// app.post('/axname', async (req, res) => {
//     const newItem = await userSchema.create(req.body)
//     res.json(newItem)
//     console.log(req.body)
// })
// app.get("/axname",async (req,res)=>{
//   const add=await userSchema.find()
//   res.send(add)

// })

// const orderdata = [
//     {
//         "orderID": "101",
//         "orderLoc": "Salem",
//         "orderStatus": "confirmed",
//         "orderPay": "online",
//         "orderPrice": "45990",
//         "orderName": "naveen",
//         "orderContact": "9845678095",
//         "order_date": "01/10/2026",
//         "order_time": "11:00:00",
//         "shipped_date": "02/10/2026",
//         "Shipped_time": "09:15:00",
//         "dilivered_date": "05/10/2026",
//         "dilivered_time": "12:30:00",
//         "shippment_loc": "Salem",
//         "transistion_loc": "Attur",
//         "transistion_date": "03/10/2026",
//         "transistion_time": "05:55:00",
//         "order_product": "HP Laptop 15",
//         "product_image": "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400"
//     },
//     {
//         "orderID": "102",
//         "orderLoc": "Chennai",
//         "orderStatus": "shipped",
//         "orderPay": "COD",
//         "orderPrice": "18999",
//         "orderName": "tamil",
//         "orderContact": "9836778686",
//         "order_date": "02/10/2026",
//         "order_time": "10:20:00",
//         "shipped_date": "04/10/2026",
//         "Shipped_time": "08:30:00",
//         "dilivered_date": "07/10/2026",
//         "dilivered_time": "04:15:00",
//         "shippment_loc": "Chennai",
//         "transistion_loc": "Tambaram",
//         "transistion_date": "05/10/2026",
//         "transistion_time": "11:40:00",
//         "order_product": "Samsung Mobile",
//         "product_image": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400"
//     },
//     {
//         "orderID": "103",
//         "orderLoc": "Theni",
//         "orderStatus": "out for delivery",
//         "orderPay": "online",
//         "orderPrice": "1999",
//         "orderName": "mani",
//         "orderContact": "9776295780",
//         "order_date": "03/10/2026",
//         "order_time": "09:45:00",
//         "shipped_date": "04/10/2026",
//         "Shipped_time": "10:00:00",
//         "dilivered_date": "06/10/2026",
//         "dilivered_time": "01:15:00",
//         "shippment_loc": "Madurai",
//         "transistion_loc": "Theni",
//         "transistion_date": "05/10/2026",
//         "transistion_time": "02:20:00",
//         "order_product": "Boat Headphones",
//         "product_image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
//     },
//     {
//         "orderID": "104",
//         "orderLoc": "Karur",
//         "orderStatus": "delivered",
//         "orderPay": "COD",
//         "orderPrice": "3499",
//         "orderName": "nandha",
//         "orderContact": "9364452957",
//         "order_date": "28/09/2026",
//         "order_time": "08:10:00",
//         "shipped_date": "29/09/2026",
//         "Shipped_time": "07:30:00",
//         "dilivered_date": "02/10/2026",
//         "dilivered_time": "06:45:00",
//         "shippment_loc": "Trichy",
//         "transistion_loc": "Karur",
//         "transistion_date": "01/10/2026",
//         "transistion_time": "09:55:00",
//         "order_product": "Smart Watch",
//         "product_image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
//     },
//     {
//         "orderID": "105",
//         "orderLoc": "Madurai",
//         "orderStatus": "out for delivery",
//         "orderPay": "COD",
//         "orderPrice": "1299",
//         "orderName": "vinoth",
//         "orderContact": "9123459578",
//         "order_date": "05/10/2026",
//         "order_time": "02:30:00",
//         "shipped_date": "06/10/2026",
//         "Shipped_time": "11:20:00",
//         "dilivered_date": "09/10/2026",
//         "dilivered_time": "03:00:00",
//         "shippment_loc": "Madurai",
//         "transistion_loc": "Melur",
//         "transistion_date": "07/10/2026",
//         "transistion_time": "04:10:00",
//         "order_product": "Wireless Keyboard",
//         "product_image": "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400"
//     }
// ];
// app.get('/', (req, res) => {
//     res.send(orderdata);
// })
// app.use(express.json())
// app.post("/mecdata", (req, res) => {
//     console.log(req.body);

// })



// const movieList=mongoose.model("movieList",{name:String})
// app.post("/list",(req,res)=>{
//     const newItem=movieList.create(req.body)
//     res.json(newItem)
//  console.log(req.body);
// })


// const studentDB = mongoose.model("studentDB",{
//     name: String,
//     email: String,
//     phone: Number,
//     city: String,
//     state: String,
//     country: String
// })
// app.use(express.json())
// app.post("/mecdata", async (req, res) => {
//     const dbvalue = await studentDB.create(req.body)
//     res.json(dbvalue)
//     console.log(req.body);
// })

