import { useState, useEffect } from "react";

function CategoryList({ selected, setSelected }) {
  const [Category, SetCategory] = useState([]);

  useEffect(() => {
    fetch("https://ecom-api.shajinac.online/api/category")
      .then((res) => res.json())
      .then((data) => {
        console.log("API DATA:", data); 
        SetCategory(data);
      });
  }, []);

  return (
    <select
      value={selected}
      onChange={(e) => {
        console.log("SELECTED VALUE:", e.target.value); 
        setSelected(e.target.value);
      }}
    >
      <option value="">Select Category</option>

      {Category.map((cat) => (
        <option key={cat._id} value={cat._id}>
          {cat.name}
        </option>
      ))}
    </select>
  );
}

export default CategoryList;