import React, { useEffect, useState } from "react";
import { Button, Checkbox, Textarea, Label, TextInput } from "flowbite-react";
import Enquirylist from "./enquiry/Enquirylist";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import Swal from "sweetalert2";

export default function Enquiry() {
  let [enquirylist, setEnquirylist] = useState([]);
  let [formdata, setFormdata] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    _id: "",
  });

  let saveEnquiry = (e) => {
    e.preventDefault();

    if (formdata._id) {
      axios.put(`http://localhost:8020/api/website/enquiry/updaterow/${formdata._id}`, formdata).then((res) => {
        console.log(res.data);

        toast.success("Enquiry updated successfully!!");

        setFormdata({
          name: "",
          email: "",
          phone: "",
          message: "",
          _id:""
        });
        getallenquiry();
      });
    } else {
      axios.post("http://localhost:8020/api/website/enquiry/insert", formdata).then((res) => {
        console.log(res.data);

        toast.success("Enquiry saved successfully!!");

        setFormdata({
          name: "",
          email: "",
          phone: "",
          message: "",
        });
        getallenquiry();
      });
    }
  };

  let getallenquiry = () => {
    axios
      .get("http://localhost:8020/api/website/enquiry/view")
      .then((res) => {
        return res.data;
      })
      .then((finaldata) => {
        if (finaldata.status) {
          setEnquirylist(finaldata.enquiryList);
        }
      });
  };

  let getvalue = (e) => {
    let inputname = e.target.name;
    let inputvalue = e.target.value;
    let olddata = { ...formdata };

    olddata[inputname] = inputvalue;
    setFormdata(olddata);
  };

  useEffect(() => {
    getallenquiry();
  }, []);

  return (
    <div>
      <ToastContainer />
      <h1 className="text-[40px] text-center py-6 font-bold">User Enquiry</h1>
      <div className="grid grid-cols-[30%_auto] gap-10">
        <div className="bg-gray-200 p-4">
          <h2 className="text-[20px] font-bold">Enquiry Form</h2>
          <form action="" onSubmit={saveEnquiry}>
            <div className="py-3">
              <Label htmlFor="name">Your Name</Label>
              <TextInput type="text" value={formdata.name} onChange={getvalue} name="name" placeholder="Enter your name" required />
            </div>
            <div className="py-3">
              <Label htmlFor="email">Your Email</Label>
              <TextInput type="text" value={formdata.email} onChange={getvalue} name="email" placeholder="Enter your Email" required />
            </div>
            <div className="py-3">
              <Label htmlFor="phone">Your Phone</Label>
              <TextInput type="text" value={formdata.phone} onChange={getvalue} name="phone" placeholder="Enter your Phone" required />
            </div>
            <div className="py-3">
              <Label htmlFor="message">Your Message</Label>
              <Textarea name="message" value={formdata.message} onChange={getvalue} placeholder="Message..." required rows={4} />
            </div>
            <div className="py-3">
              <Button type="submit" className="w-full">
                {formdata._id ? "update" : "save"}
              </Button>
            </div>
          </form>
        </div>
        <Enquirylist data={enquirylist} getallenquiry={getallenquiry} Swal={Swal} setFormdata={setFormdata} />
      </div>
    </div>
  );
}
