import { useEffect, useState } from "react";

function useGetData(url) {
  const [data, setData] = useState([]);

  useEffect(()=>{
    async function getData() {
      try {
      const response = await fetch(url);
      console.log(response);
      if (!response.ok) {
          throw new Error("could't load the database");
        }
      const result = await response.json();

      setData(result);
      } catch(error) {
        console.log(error);
      }
    }
    getData();
  }, [url]);

  return data;
}

export default useGetData;