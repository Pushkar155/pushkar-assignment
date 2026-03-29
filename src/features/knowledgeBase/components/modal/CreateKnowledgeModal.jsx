import { Select } from "antd";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { validationSchema } from "./schema";
import { initialValues } from "./initialValues";
import { useMemo } from "react";

const CreateKnowledgeModal = ({ open, setOpen, selectedItem }) => {
  const finalInitialValues = useMemo(() => {
    if (selectedItem) {
      return {
        name: selectedItem?.name || "",
        description: selectedItem?.description || "",
        vectorStore: selectedItem?.vectorStore || "qdrant",
        embeddingModel:
          selectedItem?.embeddingModel || "text-embedding-ada-002",
      };
    }
    return initialValues;
  }, [selectedItem]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 bg-black/40 flex justify-end z-40"
      onClick={() => setOpen(false)}
    >
      {/* Panel */}
      <div
        className="w-[600px] bg-white h-full flex flex-col shadow-xl z-50"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className=" p-5 pb-0 border-b">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-lg font-semibold">
                Create {selectedItem ? "Update" : "Create"} Knowledge Base
              </h2>
              <p className="text-sm text-gray-400">
                Best for quick answers from documents, websites and text files.
              </p>
            </div>
            <button onClick={() => setOpen(false)} className="text-gray-500">
              ✕
            </button>
          </div>
        </div>

        {/* Form */}
        <Formik
          initialValues={finalInitialValues}
          validationSchema={validationSchema}
          onSubmit={(values) => {
            console.log(values);
            setOpen(false);
          }}
        >
          {({ errors, touched, values, setFieldValue }) => (
            <Form className="flex flex-col flex-1 justify-between">
              <div className="p-5 space-y-5">
                {/* Name */}
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Name <span className="text-red-500">*</span>
                    <span className="text-gray-400 ml-1 text-xs">
                      (Cannot be edited later)
                    </span>
                  </label>

                  <Field
                    name="name"
                    placeholder="Name"
                    className={`mt-1 w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500
              ${
                errors.name && touched.name
                  ? "border-red-500"
                  : "border-gray-300"
              }`}
                  />

                  <ErrorMessage
                    name="name"
                    component="p"
                    className="text-xs text-red-500 mt-1"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Description
                  </label>

                  <Field
                    as="textarea"
                    name="description"
                    placeholder="Description"
                    rows={4}
                    className={`mt-1 w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500
              ${
                errors.description && touched.description
                  ? "border-red-500"
                  : "border-gray-300"
              }`}
                  />

                  <ErrorMessage
                    name="description"
                    component="p"
                    className="text-xs text-red-500 mt-1"
                  />
                </div>

                {/* ✅ Vector Store (AntD Select) */}
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Vector Store <span className="text-red-500">*</span>
                  </label>

                  <Select
                    value={values.vectorStore}
                    onChange={(value) => setFieldValue("vectorStore", value)}
                    className="mt-1 w-full"
                    size="large"
                    options={[
                      { label: "Qdrant", value: "qdrant" },
                      { label: "Pinecone", value: "pinecone" },
                    ]}
                  />

                  {errors.vectorStore && touched.vectorStore && (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.vectorStore}
                    </p>
                  )}
                </div>

                {/* ✅ Embedding Model (AntD Select) */}
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    LLM Embedding Model <span className="text-red-500">*</span>
                  </label>

                  <Select
                    value={values.embeddingModel}
                    onChange={(value) => setFieldValue("embeddingModel", value)}
                    className="mt-1 w-full"
                    size="large"
                    options={[
                      {
                        label: "text-embedding-ada-002",
                        value: "text-embedding-ada-002",
                      },
                      {
                        label: "text-embedding-3-small",
                        value: "text-embedding-3-small",
                      },
                    ]}
                  />

                  {errors.embeddingModel && touched.embeddingModel && (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.embeddingModel}
                    </p>
                  )}
                </div>
              </div>

              {/* Footer */}
              <div className="p-5 border-t flex justify-end">
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 rounded-md text-sm font-medium transition"
                >
                  {selectedItem ? "Update" : "Create"}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default CreateKnowledgeModal;
