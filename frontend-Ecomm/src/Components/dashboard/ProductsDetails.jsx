import React, { useState } from "react";
import { FaPlusCircle } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { categoryFields, productVariationConfigs } from "../../data/Top_categories";

const categoryField = categoryFields;
const productVariationConfig = productVariationConfigs;

const ProductsDetails = ({ onInputFieldsChange, category }) => {
  let maincategory = category["main"]?.toLowerCase().trim();
  let subcategory = category["sub"]?.toLowerCase().trim();
  let sub_sub_category = category["subSub"]?.toLowerCase().replace(/\s+/g, "").trim();

  console.log("main",maincategory,"sub",subcategory,"subsub",sub_sub_category)
  let veriation = productVariationConfig[maincategory]?.[subcategory]?.[sub_sub_category];

  const buildInitialVariation = () => {
    if (!veriation) return [{}];
    const initialObj = {};
    veriation.forEach((v) => {
      initialObj[v.name] = "";
    });
    return [initialObj];
  };

  const [extraFields, setExtraFields] = useState({});
  const [extravariation, setextravariation] = useState(buildInitialVariation());
  const [message, setMessage] = useState("");

  const group = categoryField[maincategory]?.[subcategory]?.[sub_sub_category] || {};

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleAddField = (section) => {
    const fieldName = prompt(`Enter field name for ${section}`);
    if (!fieldName) return;

    const newField = {
      name: fieldName.toLowerCase().trim(),
      label: fieldName,
      placeholder: `e.g., ${fieldName}`,
      type: "text",
    };

    setExtraFields((prev) => {
      const updated = { ...prev };
      if (!updated[section]) updated[section] = [];
      updated[section] = [...updated[section], newField];
      return updated;
    });
  };

  const handleAddVariation = () => {
    const newVariation = {};
    veriation.forEach((v) => {
      newVariation[v.name] = "";
    });
    setextravariation((prev) => [...prev, newVariation]);
  };

  const handleVariationChange = (index, field, value) => {
    const updated = [...extravariation];
    updated[index][field] = value;
    setextravariation(updated);
  };

  const onSubmit = (data) => {
    //  console.log("Data",data)
    let formattedData = { ...data, variations: extravariation };
     console.log("formattedData",formattedData)
    //  Convert ALL section groups object → array format
    Object.entries(formattedData).forEach(([key, value]) => {
      if (
        key !== "variations" &&
        typeof value === "object" &&
        !Array.isArray(value)
      ) {
        formattedData[key] = [value];
      }
    });

    console.log("✅ Final formatted product data:", formattedData);

    onInputFieldsChange(formattedData);

    setMessage("✅ Product details submitted successfully!");
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {Object.entries(group).map(([section, fields]) => (
          <div
            key={section}
            className="fileds_group border rounded-xl shadow-md bg-white p-6 hover:shadow-lg transition"
          >
            <h2 className="text-lg font-semibold text-gray-800 border-b pb-2 mb-4">
              {section}
            </h2>
            <div
              className={`grid gap-4 ${
                section.includes("Processor") ||
                section.includes("Camera") ||
                section.includes("variations")
                  ? "grid-cols-3"
                  : "grid-cols-2"
              }`}
            >
              {section.includes("variations") ? (
                <div className="space-y-4 col-span-full">
                  {extravariation.map((variation, index) => (
                    <div
                      key={index}
                      className="grid grid-cols-3 gap-4 items-center"
                    >
                      {veriation?.map((field) => (
                        <div key={field.name} className="flex flex-col">
                          <label className="text-sm font-medium text-gray-600 mb-1">
                            {field.label}
                          </label>
                          <input
                            type={field.type}
                            {...register(`variations.${index}.${field.name}`, {
                              required: `${field.label} is required`,
                            })}
                            placeholder={field.placeholder}
                            value={variation[field.name]}
                            onChange={(e) =>
                              handleVariationChange(index, field.name, e.target.value)
                            }
                            className="border rounded-md px-3 py-2 focus:ring-2 focus:ring-primary focus:outline-none text-sm"
                          />
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              ) : (
                <>
                  {fields.map((field) => (
                    <div
                      key={field.name}
                      className={`flex flex-col ${
                        field.name === "product Description" ? "col-span-full" : ""
                      }`}
                    >
                      <label className="text-sm font-medium text-gray-600 mb-1">
                        {field.label}
                      </label>

                      {field.type === "textarea" ? (
                        <>
                          <textarea
                            {...register(`${section}.${field.name}`, {
                              required: `${field.label} is required`,
                            })}
                            rows={field.name === "product Description" ? "6" : "2"}
                            placeholder={field.placeholder}
                            className="border rounded-md px-3 py-2 focus:ring-2 focus:ring-primary focus:outline-none text-sm"
                          />
                        </>
                      ) : (
                        <>
                          <input
                            {...register(`${section}.${field.name}`, {
                              required: `${field.label} is required`,
                            })}
                            placeholder={field.placeholder}
                            type={field.type}
                            className="border rounded-md px-3 py-2 focus:ring-2 focus:ring-primary focus:outline-none text-sm"
                          />
                        </>
                      )}
                    </div>
                  ))}

                  {extraFields[section]?.map((f) => (
                    <div key={f.name} className="grp flex flex-col">
                      <label className="text-sm font-medium text-gray-600 mb-1">
                        {f.label}
                      </label>
                      <input
                        {...register(`${section}.${f.name}`)}
                        placeholder={f.placeholder}
                        type="text"
                        className="border rounded-md px-3 py-2 focus:ring-2 focus:ring-primary focus:outline-none text-sm"
                      />
                    </div>
                  ))}
                </>
              )}
            </div>

            <div className="add_another relative top-5 col-span-full">
              {section.includes("Brand") || section.includes("pricing") ? null : (
                <p className="add text-red-500 font-semibold flex items-center cursor-pointer">
                  {section.includes("variations") ? (
                    <span onClick={handleAddVariation}>
                      <FaPlusCircle className="text-xl mr-1" />
                      Add another variation
                    </span>
                  ) : (
                    <span onClick={() => handleAddField(section)}>
                      <FaPlusCircle className="text-xl mr-1" />
                      Add another field
                    </span>
                  )}
                </p>
              )}
            </div>
          </div>
        ))}

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 mt-5"
        >
          Validate Form
        </button>
      </form>

      {message && <p className="mt-4 text-green-600 font-medium">{message}</p>}
    </div>
  );
};

export default ProductsDetails;
