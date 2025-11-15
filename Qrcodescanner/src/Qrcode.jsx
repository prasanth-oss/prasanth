import { useState } from "react";

function Qrcode(){
     const [img,setimg]=useState();
     const [userdata,setuserdata]=useState();
     const [size,setSize]=useState(150);
     function getvalue(e){
         setuserdata(e.target.value);
         console.log(userdata)
     }
     function generateQR(){
        try{
            const url=`https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${userdata}`;
            setimg(url);
        }catch(error){
          console.error("Error generating  QR code");
        }
     }
    function downloadqr(){
       fetch(img)
      .then((response) => response.blob())
      .then((blob) => {
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "qrcode.png";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      });
}

    return (
        <>
        <div className="app-container">
            <h1>QR Code Generator</h1>
            <img src={img} alt="" className="Qrimage"/>
            <div>
              <label htmlFor="datainput" className="inputlabel" >
                Data for Qr code:
              </label>
              <input type="text" id="datainput" placeholder="Enter the data for Qr code" onChange={getvalue}/>
              <label htmlFor="sizeinput" className="inputlabel" >
                image size(e.g.,150):
              </label>
              <input type="text" id="sizeinput" placeholder="Enter the image size" onChange={(e)=>{setSize(e.target.value)}}/>
              <button className="generatebutton" onClick={generateQR}>generate Qr code</button>
              <button className="downloadbutton" onClick={downloadqr}>Download Qr code</button>
            </div>
        </div>
        </>
    )
}
export default Qrcode;