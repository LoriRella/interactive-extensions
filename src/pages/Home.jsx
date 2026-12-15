import { useState } from "react";
import data from "../data";
import Button from "../components/Button";
import Card from "../components/Card";

function Home() {
  // State variables
  const [extensions, setExtensions] = useState(data);
  const [filter, setFilter] = useState("All");

  // Change the selected filter
  function handleFilter(selectedFilter) {
    setFilter(selectedFilter);
  }

  // Display extensions based on the selected filter
  function filterExtensions() {
    if (filter === "Active") {
      return extensions.filter(
        (extension) => extension.isActive === true
      );
    }

    if (filter === "Inactive") {
      return extensions.filter(
        (extension) => extension.isActive === false
      );
    }

    return extensions;
  }

  // Change the active status using the extension ID
  function toggleExtension(id) {
    setExtensions((previousExtensions) =>
      previousExtensions.map((extension) =>
        extension.id === id
          ? { ...extension, isActive: !extension.isActive }
          : extension
      )
    );
  }

  // Remove an extension using its ID
  function removeExtension(id) {
    setExtensions((previousExtensions) =>
      previousExtensions.filter(
        (extension) => extension.id !== id
      )
    );
  }

  return (
    <main className="container">
      <header className="header">
        <img
          src="/assets/images/logo.svg"
          alt="Extensions"
          className="site-logo"
        />
      </header>

      <section className="list-header">
        <h1>Extensions List</h1>

        <div className="filters">
          <Button
            label="All"
            selected={filter === "All"}
            onClick={() => handleFilter("All")}
          />

          <Button
            label="Active"
            selected={filter === "Active"}
            onClick={() => handleFilter("Active")}
          />

          <Button
            label="Inactive"
            selected={filter === "Inactive"}
            onClick={() => handleFilter("Inactive")}
          />
        </div>
      </section>

      <section className="extensions-grid">
        {filterExtensions().map((extension) => (
          <Card
            key={extension.id}
            id={extension.id}
            logo={extension.logo}
            name={extension.name}
            description={extension.description}
            isActive={extension.isActive}
            onToggle={toggleExtension}
            onRemove={removeExtension}
          />
        ))}
      </section>
    </main>
  );
}

export default Home;