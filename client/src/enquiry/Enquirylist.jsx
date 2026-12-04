import React from "react";
import { Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";
import axios from "axios";
import { toast } from "react-toastify";

export default function Enquirylist({ data, getallenquiry, Swal,setFormdata}) {
 let deleterow = (delid) => {
  Swal.fire({
    title: "Are you sure you want to delete it?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {

    if (result.isConfirmed) {

      axios.delete(`http://localhost:8020/api/website/enquiry/delete/${delid}`)
        .then((res) => {
          toast.info("Entry deleted successfully!");
          getallenquiry();

          Swal.fire({
            title: "Deleted!",
            text: "Your enquiry has been deleted.",
            icon: "success",
          });
        });

    }
  });
};
let editrow=(editid)=>{
  axios.get(`http://localhost:8020/api/website/enquiry/singlerow/${editid}`)
  .then((res)=>{
    let data=res.data
   setFormdata(data.enquiry)
  })
}
  return (
    <div className="bg-gray-200 p-4">
      

      <h2 className="text-[20px] font-bold mb-4">Enquiry List</h2>
      <div className="overflow-x-auto">
        <Table>
          <TableHead>
            <TableRow>
              <TableHeadCell>S.no</TableHeadCell>
              <TableHeadCell>name</TableHeadCell>
              <TableHeadCell>email</TableHeadCell>
              <TableHeadCell>phone</TableHeadCell>
              <TableHeadCell>message</TableHeadCell>
              <TableHeadCell>
                <span>Delete</span>
              </TableHeadCell>
              <TableHeadCell>
                <span>Edit</span>
              </TableHeadCell>
            </TableRow>
          </TableHead>
          <TableBody className="divide-y">
            {data.length > 0 ? (
              data.map((item, index) => {
                return (
                  <TableRow key={index} className="bg-white dark:border-gray-700 dark:bg-gray-800">
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{item.name}</TableCell>
                    <TableCell>{item.email}</TableCell>
                    <TableCell>{item.phone}</TableCell>
                    <TableCell>{item.message}</TableCell>
                    <TableCell>
                      <button onClick={() => deleterow(item._id)} className="bg-red-500 text-white px-4 py-2 rounded-md">
                        Delete
                      </button>
                    </TableCell>
                    <TableCell>
                      <button onClick={()=>editrow(item._id)} className="bg-blue-500 text-white px-4 py-2 rounded-md">Edit</button>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow className="bg-white dark:border-gray-700 dark:bg-gray-800">
                <TableCell colSpan={7} className="text-center">
                  No Data Found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
