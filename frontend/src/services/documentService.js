import API from "./api";

export const getDocuments = async () => {

  const response = await API.get(
    "/documents"
  );

  return response.data.documents;
};