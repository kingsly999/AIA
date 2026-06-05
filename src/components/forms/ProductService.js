// "use client";

// import React, { useEffect, useState } from "react";
// import { useOnboarding } from "../../app/context/onboardingContext";
// import { Trash2Icon, Upload, Download, X, Sheet, SheetIcon, Plus } from "lucide-react";
// import * as XLSX from "xlsx";

// const ProductServicesForm = () => {
//   const { formData, updateMultipleFields } = useOnboarding();
//   const [uploadedFileName, setUploadedFileName] = useState("");

//   const fields = [
//     { key: "product_name", label: "Product Name", placeholder: "e.g. cards" },
//     {
//       key: "product_services_description",
//       label: "Product/Service Description",
//       placeholder: "e.g. GPT and Codex APIs",
//     },
//     { key: 'product_url', label: 'Product URLs', placeholder: 'e.g. https://www.google.com', type: 'url_list' },
//     {
//       key: "key_features",
//       label: "Key Features",
//       placeholder: "e.g. Text generation, Code writing",
//     },
//     {
//       key: "key_benefits",
//       label: "Key Benefits",
//       placeholder: "e.g. Productivity, Speed",
//     },
//     {
//       key: "differentiators",
//       label: "Differentiators",
//       placeholder: "e.g. Scale, Quality",
//     },
//     {
//       key: "pricing_tiers",
//       label: "Pricing Tiers",
//       placeholder: "e.g. Free, Pro, Enterprise",
//     },
//     {
//       key: "customer_persona",
//       label: "Customer Persona",
//       placeholder: "e.g. Developers, Businesses",
//     },
//   ];

//   const createEmptyEntry = () => {
//     return fields.reduce((acc, field) => {
//       if (field.type === 'url_list') {
//         acc[field.key] = [''];
//       } else {
//         acc[field.key] = '';
//       }
//       return acc;
//     }, {});
//   };

//   useEffect(() => {
//     if (!formData.productServicesData || formData.productServicesData.length === 0) {
//       updateMultipleFields({ productServicesData: [createEmptyEntry()] });
//     } else {
//       const updatedData = formData.productServicesData.map(entry => ({
//         ...createEmptyEntry(),
//         ...entry,
//         // Ensure product_url is always an array
//         product_url: Array.isArray(entry.product_url) ? entry.product_url : (entry.product_url ? [entry.product_url] : [''])
//       }));
//       updateMultipleFields({ productServicesData: updatedData });
//     }
//   }, []);

//   const productServicesData = formData.productServicesData || [
//     createEmptyEntry(),
//   ];

//   const handleUrlChange = (entryIndex, urlIndex, value) => {
//     const updated = [...productServicesData];
//     const urls = [...(updated[entryIndex].product_url || [''])];
//     urls[urlIndex] = value;
//     updated[entryIndex] = {
//       ...updated[entryIndex],
//       product_url: urls
//     };
//     updateMultipleFields({ productServicesData: updated });
//   };

//   const handleInputChange = (index, key, value) => {
//     const updated = [...productServicesData];
//     updated[index] = {
//       ...createEmptyEntry(),
//       ...updated[index],
//       [key]: value || "",
//     };
//     updateMultipleFields({ productServicesData: updated });
//   };

//   const handleAddUrl = (entryIndex) => {
//     const updated = [...productServicesData];
//     const urls = [...(updated[entryIndex].product_url || [''])];
//     urls.push('');
//     updated[entryIndex] = {
//       ...updated[entryIndex],
//       product_url: urls
//     };
//     updateMultipleFields({ productServicesData: updated });
//   };
 
//   const handleRemoveUrl = (entryIndex, urlIndex) => {
//     const updated = [...productServicesData];
//     const urls = [...(updated[entryIndex].product_url || [''])];
//     urls.splice(urlIndex, 1);
//     // Ensure at least one URL field remains
//     if (urls.length === 0) {
//       urls.push('');
//     }
//     updated[entryIndex] = {
//       ...updated[entryIndex],
//       product_url: urls
//     };
//     updateMultipleFields({ productServicesData: updated });
//   };

//   const handleAddEntry = () => {
//     updateMultipleFields({
//       productServicesData: [...productServicesData, createEmptyEntry()],
//     });
//   };

//   const handleDeleteEntry = (index) => {
//     const updated = productServicesData.filter((_, i) => i !== index);
//     updateMultipleFields({
//       productServicesData: updated.length > 0 ? updated : [createEmptyEntry()],
//     });
//   };

//   const handleDownloadSample = () => {
//     const link = document.createElement("a");
//     link.href = "/AIA/Files/product_sample.xlsx";
//     link.download = "sample.xls";
//     link.click();
//   };

//   const handleFileUpload = (event) => {
//     const file = event.target.files?.[0];
//     if (!file) return;

//     setUploadedFileName(file.name);

//     const reader = new FileReader();
//     reader.onload = (e) => {
//       const data = new Uint8Array(e.target.result);
//       const workbook = XLSX.read(data, { type: "array" });
//       const sheetName = workbook.SheetNames[0];
//       const worksheet = workbook.Sheets[sheetName];
//       const jsonData = XLSX.utils.sheet_to_json(worksheet, { defval: "" });

//       const mappedData = jsonData.map((row) => {
//         const entry = createEmptyEntry();
//         fields.forEach((f) => {
//           entry[f.key] = row[f.label] || row[f.key] || "";
//         });
//         return entry;
//       });

//       if (mappedData.length > 0) {
//         updateMultipleFields({ productServicesData: mappedData });
//       }
//     };
//     reader.readAsArrayBuffer(file);
//   };

//   const handleRemoveFile = () => {
//     setUploadedFileName(null);
//     updateMultipleFields({ productServicesData: [createEmptyEntry()] });
//   };

//   const renderUrlField = (field, entry, entryIdx) => {
//     const urls = entry[field.key] || [''];
//     return (
//       <div key={field.key} className="md:col-span-2">
//         <div className="flex justify-between items-center mb-2">
//           <label className="block text-sm">{field.label}</label>
//           <button
//             type="button"
//             onClick={() => handleAddUrl(entryIdx)}
//             className="flex items-center gap-1 px-2 py-1 text-xs rounded-md bg-gray-100 hover:bg-gray-200 text-gray-700"
//           >
//             <Plus size={12} />
//             Add URL
//           </button>
//         </div>
//         <div className="space-y-2">
//           {urls.map((url, urlIdx) => (
//             <div key={urlIdx} className="flex gap-2">
//               <input
//                 type="url"
//                 value={url || ''}
//                 onChange={(e) => handleUrlChange(entryIdx, urlIdx, e.target.value)}
//                 onBlur={(e) => handleUrlChange(entryIdx, urlIdx, e.target.value || "")}
//                 placeholder={field.placeholder}
//                 className="flex-1 px-4 py-2 text-xs placeholder:text-sm border border-slate-600/50 rounded-xl"
//               />
//               {urls.length > 1 && (
//                 <button
//                   type="button"
//                   onClick={() => handleRemoveUrl(entryIdx, urlIdx)}
//                   className="p-2 rounded-xl hover:bg-red-100 text-red-600"
//                 >
//                   <X size={16} />
//                 </button>
//               )}
//             </div>
//           ))}
//         </div>
//       </div>
//     );
//   };

//   return (
//     <div className="space-y-6 text-black">
//       <div className="flex flex-wrap gap-3 justify-between items-center">
//         <h2 className="text-sm font-semibold">Product & Services</h2>
//         <div className="flex gap-3">
//           <button
//             onClick={handleAddEntry}
//             className="px-4 py-2 text-sm rounded-lg bg-blue-600 text-white hover:bg-blue-700"
//           >
//             + Add
//           </button>
//         </div>
//       </div>
//       <div className="w-full rounded-2xl text-center  border-green-300 border-dashed border-[1.5px] bg-white p-4 space-y-6">
//         <div>
//           <h2 className="text-sm font-semibold text-gray-800">
//             Upload Excel File
//           </h2>
//           <p className="text-xs text-gray-500 mt-1">
//             Upload your Excel file or download a sample template to get started.
//           </p>
//         </div>

//         <div className="flex flex-col justify-center items-center sm:flex-row gap-4">
//           <button
//             onClick={handleDownloadSample}
//             className="flex items-center justify-center gap-2 rounded-xl border border-green-600 px-4 py-2 text-xs font-medium text-green-600 transition-all hover:bg-green-600 hover:text-white w-full sm:w-auto"
//           >
//             <Sheet size={16} /> Download Sample
//           </button>

//           {!uploadedFileName ? (
//             <label className="cursor-pointer flex items-center justify-center gap-2 rounded-xl border border-blue-600 px-4 py-2 text-xs font-medium text-blue-600 transition-all hover:bg-blue-600 hover:text-white w-full sm:w-auto">
//               <Sheet size={16} />
//               Upload Excel
//               <input
//                 type="file"
//                 accept=".xls,.xlsx"
//                 onChange={handleFileUpload}
//                 className="hidden"
//               />
//             </label>
//           ) : (
//             <div className="flex items-center justify-between rounded-xl border border-gray-300 bg-gray-50 px-4 py-2 text-sm shadow-sm w-full sm:w-auto">
//               <span className="truncate max-w-[120px] text-gray-700">
//                 {uploadedFileName}
//               </span>
//               <button
//                 onClick={handleRemoveFile}
//                 className="ml-2 p-1 rounded-full hover:bg-red-100 transition"
//               >
//                 <X size={16} className="text-red-500" />
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//       <div className="max-h-[350px] overflow-y-auto space-y-6 pr-2">
//         {productServicesData.map((entry, idx) => (
//           <div
//             key={idx}
//             className="relative grid grid-cols-1 md:grid-cols-2 gap-3 p-4 border border-slate-300 rounded-xl bg-white"
//           >
//             {fields.map((field) => (
//               field.type === 'url_list' ? (
//                 renderUrlField(field, entry, idx)
//               ) : (
//                 <div key={field.key}>
//                   <label className="block text-sm mb-2">{field.label}</label>
//                   <input
//                     type="text"
//                     value={entry[field.key] || ''}
//                     onChange={(e) => handleInputChange(idx, field.key, e.target.value)}
//                     onBlur={(e) => handleInputChange(idx, field.key, e.target.value || "")}
//                     placeholder={field.placeholder}
//                     className="w-full px-4 py-2 text-xs placeholder:text-sm border border-slate-600/50 rounded-xl"
//                   />
//                 </div>
//               )
//             ))}

//             {idx > 0 && (
//               <button
//                 onClick={() => handleDeleteEntry(idx)}
//                 className="absolute top-2 right-2 p-1 rounded-full hover:bg-red-100"
//               >
//                 <Trash2Icon size={16} color="red" />
//               </button>
//             )}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ProductServicesForm;







"use client";

import React, { useEffect, useState } from "react";
import { useOnboarding } from "../../app/context/onboardingContext";
import {
  Trash2Icon,
  Upload,
  Download,
  X,
  Sheet,
  SheetIcon,
  Plus,
} from "lucide-react";
import * as XLSX from "xlsx-js-style";
import { toast } from "react-toastify";

const ProductServicesForm = ({limit}) => {
  const { formData, updateMultipleFields } = useOnboarding();
  const [uploadedFileName, setUploadedFileName] = useState("");

  const fields = [
    { key: "product_name", label: "Product Name", placeholder: "e.g. cards" },
    {
      key: "product_services_description",
      label: "Product/Service Description",
      placeholder: "e.g. GPT and Codex APIs",
      type: "textarea",
    },
    
    {
      key: "product_url",
      label: "Product URLs",
      placeholder: "e.g. https://www.google.com",
      type: "url_list",
    },
    {
      key: "key_features",
      label: "Key Features",
      placeholder: "e.g. Text generation, Code writing",
    },
    {
      key: "key_benefits",
      label: "Key Benefits",
      placeholder: "e.g. Productivity, Speed",
    },
    {
      key: "differentiators",
      label: "Differentiators",
      placeholder: "e.g. Scale, Quality",
    },
    {
      key: "customer_persona",
      label: "Customer Persona",
      placeholder: "e.g. Developers, Businesses",
    },
    {
      key: "pricing_tiers",
      label: "Pricing Tiers",
      placeholder: "e.g. Free, Pro, Enterprise",
      type: "textarea",
    },

    {
      key: "product_offers",
      label: "Product Offers",
      placeholder: "e.g. Free Trial, Demo",
      parent: "product_data",
      type: "textarea",
    },
    {
      key: "available_platforms",
      label: "Available Platforms",
      placeholder: "e.g. Online, Offline",
      type: "multi_select",
      options: ["Online", "Offline"],
      parent: "product_data",
    },
  ];

  const createEmptyEntry = () => {
    const base = fields.reduce((acc, field) => {
      if (field.parent === "product_data") {
        if (!acc.product_data) acc.product_data = {};
        if (field.type === "multi_select") {
          acc.product_data[field.key] = [];
        } else {
          acc.product_data[field.key] = "";
        }
      } else if (field.type === "url_list") {
        acc[field.key] = [""];
      } else {
        acc[field.key] = "";
      }
      return acc;
    }, {});
    return base;
  };

  useEffect(() => {
    if (
      !formData.productServicesData ||
      formData.productServicesData.length === 0
    ) {
      updateMultipleFields({ productServicesData: [createEmptyEntry()] });
    } else {
      const updatedData = formData.productServicesData.map((entry) => ({
        ...createEmptyEntry(),
        ...entry,
        product_url: Array.isArray(entry.product_url)
          ? entry.product_url
          : entry.product_url
          ? [entry.product_url]
          : [""],
      }));
      updateMultipleFields({ productServicesData: updatedData });
    }

    if(!formData.productServicesDeleteIds){
      updateMultipleFields({ productServicesDeleteIds: [] });
    }
  }, []);

  const productServicesData = formData.productServicesData || [
    createEmptyEntry(),
  ];

  const productServicesDeleteIds = formData.productServicesDeleteIds || [];

  const handleUrlChange = (entryIndex, urlIndex, value) => {
    const updated = [...productServicesData];
    const urls = [...(updated[entryIndex].product_url || [""])];
    urls[urlIndex] = value;
    updated[entryIndex] = {
      ...updated[entryIndex],
      product_url: urls,
    };
    updateMultipleFields({ productServicesData: updated });
  };

  const handleInputChange = (index, key, value, parent) => {
    const updated = [...productServicesData];
    const current = { ...updated[index] };

    if (parent === "product_data") {
      current.product_data = { ...current.product_data, [key]: value || "" };
    } else {
      current[key] = value || "";
    }

    updated[index] = current;
    updateMultipleFields({ productServicesData: updated });
  };

  const handleToggle = (index, key, value, parent) => {
    const updated = [...productServicesData];
    const current = { ...updated[index] };

    if (parent === "product_data") {
      const selectedValues = Array.isArray(current.product_data?.[key])
        ? current.product_data[key]
        : [];
      let newValues = [...selectedValues];

      if (newValues.includes(value)) {
        newValues = newValues.filter((v) => v !== value);
      } else {
        newValues.push(value);
      }

      current.product_data = { ...current.product_data, [key]: newValues };
    }

    updated[index] = current;
    updateMultipleFields({ productServicesData: updated });
  };

  const handleAddUrl = (entryIndex) => {
    const updated = [...productServicesData];
    const urls = [...(updated[entryIndex].product_url || [""])];
    urls.push("");
    updated[entryIndex] = {
      ...updated[entryIndex],
      product_url: urls,
    };
    updateMultipleFields({ productServicesData: updated });
  };

  const handleRemoveUrl = (entryIndex, urlIndex) => {
    const updated = [...productServicesData];
    const urls = [...(updated[entryIndex].product_url || [""])];
    urls.splice(urlIndex, 1);
    if (urls.length === 0) {
      urls.push("");
    }
    updated[entryIndex] = {
      ...updated[entryIndex],
      product_url: urls,
    };
    updateMultipleFields({ productServicesData: updated });
  };

  const handleAddEntry = () => {
    if(limit && productServicesData.length>=limit){
      toast.info(`You can add up to ${limit} products/services as per your current plan.`);
      return;
    }
    updateMultipleFields({
      productServicesData: [...productServicesData, createEmptyEntry()],
    });
  };

  const handleDeleteEntry = (index,product) => {
    const updated = productServicesData.filter((_, i) => i !== index);
    updateMultipleFields({
      productServicesData: updated.length > 0 ? updated : [createEmptyEntry()],
    });
    if(product.product_id){
      updateMultipleFields({
        productServicesDeleteIds: [...productServicesDeleteIds, product.product_id],
      });
    }
  };

  const handleDownloadSample = () => {
    const link = document.createElement("a");
    link.href = "/AIA/Files/product_sample.xlsx";
    link.download = "sample.xls";
    link.click();
  };

  const handleFileUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploadedFileName(file.name);

    const reader = new FileReader();
    reader.onload = (e) => {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(worksheet, { defval: "" });

      const mappedData = jsonData.map((row) => {
        const entry = createEmptyEntry();

        fields.forEach((field) => {
          let value = row[field.label] || row[field.key] || "";

          if (field.key === "product_url" || field.type === "url_list") {
            if (typeof value === "string" && value.trim() !== "") {
              if (value.includes(",")) {
                value = value
                  .split(",")
                  .map((v) => v.trim())
                  .filter((v) => v !== "");
              } else {
                value = [value.trim()];
              }
            } else {
              value = [""];
            }
          } else if (field.type === "multi_select") {
            if (typeof value === "string" && value.trim() !== "") {
              if (value.includes(",")) {
                value = value
                  .split(",")
                  .map((v) => v.trim())
                  .filter((v) => v !== "");
              } else {
                value = [value.trim()];
              }
            } else {
              value = [];
            }
          } else {
            if (typeof value === "string") {
              value = value.trim();
            }
          }

          if (field.parent === "product_data") {
            if (!entry.product_data) entry.product_data = {};
            entry.product_data[field.key] = value;
          } else {
            entry[field.key] = value;
          }
        });

        return entry;
      });

      if (mappedData.length > 0) {
        updateMultipleFields({ productServicesData: mappedData });
      }
    };
    reader.readAsArrayBuffer(file);
  };

  const handleRemoveFile = () => {
    setUploadedFileName(null);
    updateMultipleFields({ productServicesData: [createEmptyEntry()] });
  };

  const renderUrlField = (field, entry, entryIdx) => {
    const urls = Array.isArray(entry[field.key]) ? entry[field.key] : [""];
    return (
      <div key={field.key} className="md:col-span-2">
        <div className="flex justify-between items-center mb-2">
          <label className="block text-sm">{field.label}</label>
          <button
            type="button"
            onClick={() => handleAddUrl(entryIdx)}
            className="flex items-center gap-1 px-2 py-1 text-xs rounded-md bg-gray-100 hover:bg-gray-200 text-gray-700"
          >
            <Plus size={12} />
            Add URL
          </button>
        </div>
        <div className="space-y-2">
          {urls.map((url, urlIdx) => (
            <div key={urlIdx} className="flex gap-2">
              <input
                type="url"
                value={url || ""}
                onChange={(e) =>
                  handleUrlChange(entryIdx, urlIdx, e.target.value)
                }
                onBlur={(e) =>
                  handleUrlChange(entryIdx, urlIdx, e.target.value || "")
                }
                placeholder={field.placeholder}
                className="flex-1 px-4 py-2 text-xs placeholder:text-sm border border-slate-600/50 rounded-xl"
              />
              {urls.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleRemoveUrl(entryIdx, urlIdx)}
                  className="p-2 rounded-xl hover:bg-red-100 text-red-600"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 text-black">
      <div className="flex flex-wrap gap-3 justify-between items-center">
        <h2 className="text-sm font-semibold">Product & Services</h2>
        <div className="flex gap-3">
          <button
            onClick={handleAddEntry}
            className="px-4 py-2 text-sm rounded-lg bg-blue-600 text-white hover:bg-blue-700"
          >
            + Add
          </button>
        </div>
      </div>
      <div className="w-full rounded-2xl text-center  border-green-300 border-dashed border-[1.5px] bg-white p-4 space-y-6">
        <div>
          <h2 className="text-sm font-semibold text-gray-800">
            Upload Excel File
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Upload your Excel file or download a sample template to get started.
          </p>
        </div>

        <div className="flex flex-col justify-center items-center sm:flex-row gap-4">
          <button
            onClick={handleDownloadSample}
            className="flex items-center justify-center gap-2 rounded-xl border border-green-600 px-4 py-2 text-xs font-medium text-green-600 transition-all hover:bg-green-600 hover:text-white w-full sm:w-auto"
          >
            <Sheet size={16} /> Download Sample
          </button>

          {!uploadedFileName ? (
            <label className="cursor-pointer flex items-center justify-center gap-2 rounded-xl border border-blue-600 px-4 py-2 text-xs font-medium text-blue-600 transition-all hover:bg-blue-600 hover:text-white w-full sm:w-auto">
              <Sheet size={16} />
              Upload Excel
              <input
                type="file"
                accept=".xls,.xlsx"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          ) : (
            <div className="flex items-center justify-between rounded-xl border border-gray-300 bg-gray-50 px-4 py-2 text-sm shadow-sm w-full sm:w-auto">
              <span className="truncate max-w-[120px] text-gray-700">
                {uploadedFileName}
              </span>
              <button
                onClick={handleRemoveFile}
                className="ml-2 p-1 rounded-full hover:bg-red-100 transition"
              >
                <X size={16} className="text-red-500" />
              </button>
            </div>
          )}
        </div>
      </div>
      <div className="max-h-[350px] overflow-y-auto space-y-6 pr-2">
        {productServicesData.map((entry, idx) => (
          <div
            key={idx}
            className="relative grid grid-cols-1 md:grid-cols-2 gap-3 p-4 border border-slate-300 rounded-xl bg-white"
          >
            {fields.map((field) => {
              if (field.type === "url_list") {
                return renderUrlField(field, entry, idx);
              } else if (field.type === "multi_select") {
                const selectedValues = Array.isArray(
                  field.parent === "product_data"
                    ? entry.product_data?.[field.key]
                    : entry[field.key]
                )
                  ? field.parent === "product_data"
                    ? entry.product_data?.[field.key]
                    : entry[field.key]
                  : [];

                return (
                  <div key={field.key} className="md:col-span-2">
                    <label className="block text-sm mb-2">{field.label}</label>
                    <div className="flex gap-3">
                      {field.options.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() =>
                            handleToggle(idx, field.key, option, field.parent)
                          }
                          className={`px-4 py-2 text-xs rounded-xl border transition ${
                            selectedValues.includes(option)
                              ? "bg-blue-600 text-white border-blue-600"
                              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              } else if (field.type === "textarea") {
                const value =
                  field.parent === "product_data"
                    ? entry.product_data?.[field.key] || ""
                    : entry[field.key] || "";

                return (
                  <div key={field.key} className="md:col-span-2">
                    <label className="block text-sm mb-2">{field.label}</label>
                    <textarea
                      value={value}
                      onChange={(e) =>
                        handleInputChange(
                          idx,
                          field.key,
                          e.target.value,
                          field.parent
                        )
                      }
                      onBlur={(e) =>
                        handleInputChange(
                          idx,
                          field.key,
                          e.target.value || "",
                          field.parent
                        )
                      }
                      placeholder={field.placeholder}
                      rows={3}
                      className="w-full px-4 py-2 text-xs placeholder:text-sm border border-slate-600/50 rounded-xl resize-vertical min-h-[60px]"
                    />
                  </div>
                );
              } else {
                const value =
                  field.parent === "product_data"
                    ? entry.product_data?.[field.key] || ""
                    : entry[field.key] || "";

                return ( 
                  <div key={field.key} className={`${field.key == "product_name" && "md:col-span-2"}`}>
                    <label className="block text-sm mb-2 ">{field.label}</label>
                    <input
                      type="text"
                      value={value}
                      onChange={(e) =>
                        handleInputChange(
                          idx,
                          field.key,
                          e.target.value,
                          field.parent
                        )
                      }
                      onBlur={(e) =>
                        handleInputChange(
                          idx,
                          field.key,
                          e.target.value || "",
                          field.parent
                        )
                      }
                      placeholder={field.placeholder}
                      className="w-full px-4 py-2 text-xs placeholder:text-sm border border-slate-600/50 rounded-xl"
                    />
                  </div>
                );
              }
            })}

            {idx > 0 && (
              <button
                onClick={() => handleDeleteEntry(idx,entry)}
                className="absolute top-2 right-2 p-1 rounded-full hover:bg-red-100"
              >
                <Trash2Icon size={16} color="red" />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductServicesForm;