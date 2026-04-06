"use client";

import React, { useState } from "react";
import {
  ColumnDef,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
  flexRender,
  SortingState,
} from "@tanstack/react-table";

type Property = {
  name: string;
  price: number;
};

export default function AirbnbCardsTable() {
  const dummyData: Property[] = [
    { name: "Modern Condo in BGC", price: 3500 },
    { name: "Beachfront Villa in Cebu", price: 8200 },
    { name: "Cozy Apartment in Makati", price: 2800 },
    { name: "Luxury Penthouse in Taguig", price: 12000 },
    { name: "Budget Room near UP Diliman", price: 1200 },
  ];

  const [data, setData] = useState<Property[]>(dummyData);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [sorting, setSorting] = useState<SortingState>([]);

  const columns: ColumnDef<Property>[] = [
    {
      accessorKey: "name",
      header: "Property Name",
      enableSorting: true,
    },
    {
      accessorKey: "price",
      header: "Nightly Rate",
      enableSorting: true,
      cell: ({ getValue }) => `₱${getValue<number>()}`,
    },
  ];

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  const addProperty = () => {
    if (!name || !price) return;

    setData((prev) => [...prev, { name, price: Number(price) }]);

    setName("");
    setPrice("");
  };

  return (
    <div className="p-6 space-y-6">
      {/* Input */}
      <div className="flex gap-2">
        <input
          placeholder="Property Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="border p-2 rounded"
        />
        <button
          onClick={addProperty}
          className="bg-blue-500 text-white px-4 rounded"
        >
          Add
        </button>
      </div>

      {/* Sort Controls */}
      <div className="flex gap-2">
        {table.getHeaderGroups().map((headerGroup) =>
          headerGroup.headers.map((header) => (
            <button
              key={header.id}
              onClick={header.column.getToggleSortingHandler()}
              className="border px-3 py-1 rounded"
            >
              {flexRender(header.column.columnDef.header, header.getContext())}
            </button>
          ))
        )}
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {table.getRowModel().rows.map((row) => {
          const property = row.original;

          return (
            <div
              key={row.id}
              className="border rounded-xl p-4 shadow hover:shadow-lg transition"
            >
              <h2 className="text-lg font-semibold">{property.name}</h2>
              <p className="text-gray-600">₱{property.price} / night</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
