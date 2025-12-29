import React, { useState } from "react";
import Box from "../components/Box";
import Stack from "../components/Stack";
import Table from "../components/Table";
import { toast } from "react-toastify";

const ImportData = () => {
    const [file, setFile] = useState(null);
    const [tableData, setTableData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");

    const handleFileSelect = (e) => {
        const selectedFile = e.target.files[0];
        console.log(selectedFile);
        
        if (!selectedFile) return;
        const isCSV = selectedFile.type === "text/csv" || selectedFile.name.toLowerCase().endsWith(".csv");//format
        if (!isCSV) {
            toast.error("Please upload a CSV file");
            setFile(null)
            setTableData(null)
            setSuccess("")
            return; //not selecting the file
        }
        setFile(selectedFile); //if the file is "csv" then select it to upload
        setSuccess("");
        setTableData(null)//dont show the prevoius result when new file selected
    };

    const parseCSV = (text) => { 
        const lines = text.split("\n"); //line wise splitting
        const headers = lines[0].split(",").map((h) => h.trim());//headings
        const rows = lines.slice(1).map((line) => {//accessing data rows without headings with line wise
            const values = line.split(",");
            return headers.reduce((acc, header, index) => {
                acc[header] = values[index]?.trim();
                return acc;//corresponding header and its data in object
            }, {});
        });
        return {  rows ,headers};//headings and the rows headings and data
    };

    const handleUpload = () => {
        if (!file) {
          toast.error("Select a File ") 
          return; }
        setLoading(true);
        setTimeout(() => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const parsed = parseCSV(e.target.result);
                setTableData(parsed);
                setSuccess("Billing data imported successfully!");
                toast.success("Successfully Uploaded The File")
                setLoading(false);
            };
            reader.readAsText(file);//read the file contents 
        }, 1000);
    };

    return (
        <Box padding="24px">
            <Stack spacing="20px">
                <Stack spacing="8px">
                    <h1 className="text-center font-black text-2xl">Import Billing Data</h1>
                    <p className="text-center font-medium">Upload a CSV file to import billing or invoice data into the system.</p>
                </Stack>
              {/* File Choosing */}
                <Box padding="10px" border=" #e5e7eb" radius="10px">
                    <Stack spacing="30px">
                        <label className="w-1/12  mx-210 cursor-pointer">
                            <input type="file" accept=".csv" onChange={handleFileSelect} hidden />
                            <img
                                className=""
                                src="https://cdn-icons-png.flaticon.com/512/1092/1092216.png"
                                width={150}
                                alt=""
                            />
                        </label>
                        {/* Showing Selected file */}
                        {file && (
                            <span className="text-center text-md mt-5">
                                Selected file: <span className="text-red-500 font-medium text-xl">{file.name}</span>{" "}
                            </span>
                        )}
                {/* Upload button */}
                        <button
                            onClick={handleUpload}
                            disabled={loading}
                            className="border w-1/4 mx-170 py-1.5 rounded-xl text-lg font-semibold font-stretch-0% bg-blue-700 text-white cursor-pointer"
                        >
                            {loading ? "Uploading..." : "Upload"}
                        </button>

                        {success && <span className="text-green-500 text-center font-medium">{success}</span>}
                    </Stack>
                </Box>

                {/* Table */}
                {tableData && (
                    <Box>
                        <Table
                            title={`Imported Data - ${file?.name}`}
                            columns={tableData.headers}//the headings
                            data={tableData.rows}//[{headings : data,...},nextline{headings:data,....}.....]
                        />
                    </Box>
                )}
            </Stack>
        </Box>
    );
};

export default ImportData;
