let express=require('express')
let mongoose=require('mongoose');
let cors=require('cors')
const enquiryroutes = require('./App/routes/web/Enquiryroutes');
require('dotenv').config()
let app=express();
app.use(express.json())

app.use(cors())
//app routes
app.use('/api/website/enquiry',enquiryroutes)





//connect to mongoose 
mongoose.connect(process.env.DBURL).then(()=>{
    console.log("connected to mongodb")
    app.listen(process.env.PORT || 3000,()=>{
         console.log("server is running")
    })
}).catch((err)=>{console.log(err)})

