let express=require('express');
const { enquiryinsert, enquiryList, enquiryDelete, editRow, updaterow } = require('../../contollers/web/enquirycontroller');
let enquiryroutes=express.Router();

enquiryroutes.post('/insert',enquiryinsert)

enquiryroutes.get('/view',enquiryList)

enquiryroutes.delete('/delete/:id',enquiryDelete)

enquiryroutes.get('/singlerow/:id',editRow)

enquiryroutes.put('/updaterow/:id',updaterow)


module.exports=enquiryroutes