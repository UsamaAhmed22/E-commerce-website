import { useState } from "react";

const useSearch = (products) => {
    const [searchText, setSearchText] = useState("");
    const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchText.toLowerCase())
);
return{ searchText, setSearchText, filteredProducts};
};

export default useSearch;