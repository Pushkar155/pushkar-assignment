import * as Yup from "yup";

export const validationSchema = Yup.object({
  name: Yup.string().required("Name Is Required"),
  description: Yup.string().required("Description Is Required"),
  vectorStore: Yup.string().required("Vector Store  Is Required"),
  embeddingModel: Yup.string().required("Model Is Required"),
});
