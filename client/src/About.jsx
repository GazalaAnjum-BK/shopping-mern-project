import { useEffect, useState } from "react";
import axios from "axios";

function About() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [editId, setEditId] = useState(null);

  const API = "http://localhost:5000/api/products";

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {const handleSave = async () => {
  console.log("BUTTON CLICKED");

  try {
    const response = await axios.post(
      "http://localhost:5000/api/products",
      {
        name: "Test Product",
        description: "Test Description",
      }
    );

    console.log("Response:", response.data);
    fetchProducts();
  } catch (error) {
    console.log("ERROR:", error);
  }
};
    const res = await axios.get(API);
    setProducts(res.data);
  };

  const handleSave = async () => {
    if (!name || !description) {
      alert("Please fill all fields");
      return;
    }

    try {
      if (editId) {
        await axios.put(`${API}/${editId}`, { name, description });
      } else {
        await axios.post(API, { name, description });
      }

      setName("");
      setDescription("");
      setEditId(null);
      fetchProducts();
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (product) => {
    setName(product.name);
    setDescription(product.description);
    setEditId(product._id);
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchProducts();
  };

  return (
    <div style={{ paddingBottom: "60px", textAlign: "center" }}>
      <h2>Product Details</h2>

      <input
        placeholder="Product Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button onClick={handleSave}>
        {editId ? "Update" : "Add"}
      </button>

      <table border="1" style={{ margin: "20px auto", width: "70%" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map((p) => (
            <tr key={p._id}>
              <td>{p.name}</td>
              <td>{p.description}</td>
              <td>
                <button onClick={() => handleEdit(p)}>Edit</button>
                <button onClick={() => handleDelete(p._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default About;