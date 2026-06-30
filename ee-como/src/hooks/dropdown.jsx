import React, { useState, useRef, useEffect } from "react";

const Dropdown = () => {
  const [open, setOpen] = useState(false);
  const [locked, setLocked] = useState(false);

  const dropdownRef = useRef(null);

  // click outside handler
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setOpen(false);
        setLocked(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div
      className="dropdown"
      ref={dropdownRef}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => {
        if (!locked) setOpen(false);
      }}
    >
      <button
        onClick={() => {
          setLocked(true);
          setOpen(true);
        }}
      >
        Nuts
      </button>

      <div className={`content ${open ? "show" : ""}`}>
        <a onClick={() => setLocked(false)}>Almond</a>
        <a onClick={() => setLocked(false)}>Walnut</a>
        <a onClick={() => setLocked(false)}>Pistachio</a>
        <a onClick={() => setLocked(false)}>Pecan</a>
      </div>
    </div>
  );
};

export default Dropdown;