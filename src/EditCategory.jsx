import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

function EditCategory() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [category, setCategory] = useState({
        name: "",
        image: "",
    });

    const fetchCategory = async () => {
        try {
            let res = await fetch(`https://ecom-api.shajinac.online/api/categoryid/${id}`);
            let data = await res.json();

            console.log("DATA:", data);

            setCategory({
                name: data?.name ?? "",
                image: data?.image ?? "",
            });

        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        if (id) fetchCategory();
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setCategory((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleUpdate = async (e) => {
        e.preventDefault();

        let res = await fetch(`https://ecom-api.shajinac.online/api/category/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(category),
        });

        if (res.ok) {
            alert("Category updated");
            navigate("/admin/category");
        } else {
            let data = await res.json();
            console.error(data.message);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form
                onSubmit={handleUpdate}
                className="bg-white p-8 rounded-xl shadow-md w-full max-w-md space-y-4"
            >
                <h2 className="text-2xl font-bold text-center">Edit Category</h2>

                <input
                    type="text"
                    name="name"
                    value={category.name || ""}
                    onChange={handleChange}
                    placeholder="Category name"
                    className="w-full p-2 border rounded-lg"
                />

                <input
                    type="text"
                    name="image"
                    value={category.image || ""}
                    onChange={handleChange}
                    placeholder="Image URL"
                    className="w-full p-2 border rounded-lg"
                />

                <button
                    type="submit"
                    className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
                >
                    Update Category
                </button>
            </form>
        </div>
    );
}

export default EditCategory;