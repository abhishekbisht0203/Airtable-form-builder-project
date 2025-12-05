import React  from "react";
import { useEffect, useState } from "react";
import { getForms, addForm } from "../api/forms";
import Header from "./Header";
import FormCard from "./FormCard";
import FieldInput from "./FieldInput";


export default function Dashboard() {
  const [forms, setForms] = useState([]);

  const fetchForms = async () => {
    try {
      const data = await getForms();
      setForms(data.forms);
    } catch (err) {
      console.error("Error fetching forms:", err);
    }
  };

  const handleAddForm = async () => {
    try {
      const newForm = {
        name: "New Form",
        description: "Describe your form here",
      };
      const savedForm = await addForm(newForm);
      setForms([...forms, savedForm]);
    } catch (err) {
      console.error("Error adding form:", err);
    }
  };

  useEffect(() => {
    fetchForms();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <Header onAddForm={handleAddForm} />

      <main className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {forms.map((form) => (
          <FormCard key={form.id} form={form} />
        ))}
      </main>

      <FieldInput onAdd={() => alert("Add field logic here")} />
    </div>
  );
}
