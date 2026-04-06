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
import { Card, CardContent,CardDescription,CardHeader,CardTitle,CardFooter} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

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
        <Input
          placeholder="Property Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded placeholder:text-stone-200"
        />
        <Input
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="border p-2 rounded placeholder:text-stone-200"
        />
        <Button
          onClick={addProperty}
          className="bg-blue-500 text-white px-4 rounded"
        >
          Add
        </Button>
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
              {"Sort by " + flexRender(header.column.columnDef.header, header.getContext())}
            </button>
          ))
        )}
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {table.getRowModel().rows.map((row) => {
          const property = row.original;

          return (
            <Card
              key={row.id}
              // className="border rounded-xl p-4 shadow hover:shadow-lg transition"
              className="hover:scale-105 border-2 border-gray-300"
            >
              <CardHeader>
                <CardTitle>{property.name}</CardTitle>
              </CardHeader>
              <CardContent className="w-full min-h-[200px] bg-slate-500">
              </CardContent>
              <CardFooter>₱{property.price} / night</CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
