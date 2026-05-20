import { useEffect, useMemo, useState } from "react"

import { IconAlert, IconSearch, IconSort } from "@/components/icons"
import { ProductRowActions } from "@/components/ProductRowActions"
import { cn } from "@/lib/utils"

interface Product {
  id: number
  no: number
  image: string
  product_name: string
  brand: string
  default_sku: string
  asin: string
  selling_price: string
  lhs_score: string
  fulfillment: string
}

const thClass =
  "h-auto px-6 py-5 text-left align-middle text-[13px] font-medium text-[#6b7280] bg-[#faf8f4]"
const tdClass = "px-6 py-5 align-middle text-[14px] text-[#374151]"
const rowClass = "border-b border-[#f1ece4] transition-colors hover:bg-[#faf8f4]"

export default function Product() {
  const [products, setProducts] = useState<Product[]>([])
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>("")

  const fetchProducts = async (): Promise<void> => {
    try {
      setLoading(true)
      setError("")

      const response = await fetch(`${import.meta.env.VITE_BASE_URL}/products`)

      if (!response.ok) {
        let message = "Failed to fetch products"
        try {
          const body = (await response.json()) as { message?: string }
          if (body.message) message = body.message
        } catch {
          message = `${message} (${response.status})`
        }
        throw new Error(message)
      }

      const data = (await response.json()) as Product[]
      setProducts(data)
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message)
      } else {
        setError("Something went wrong")
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void fetchProducts()
  }, [])

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const value = search.toLowerCase()

      return (
        product.product_name.toLowerCase().includes(value) ||
        product.brand.toLowerCase().includes(value) ||
        product.asin.toLowerCase().includes(value) ||
        product.default_sku.toLowerCase().includes(value)
      )
    })
  }, [products, search])

  return (
    <div className="min-h-[calc(100svh-3.5rem)] px-4 py-6 md:min-h-svh md:px-8">
      <div className="mx-auto max-w-400">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-[34px] font-semibold tracking-tight text-[#1f2937]">
              Products
            </h1>
            <p className="mt-1 text-sm text-[#9ca3af]">
              {filteredProducts.length} products total
            </p>
          </div>
        </div>

        <div className="relative mb-6 w-full max-w-md">
          <IconSearch
            className="absolute top-1/2 left-4 -translate-y-1/2 text-[#9ca3af]"
            size={18}
          />
          <input
            type="text"
            placeholder="Search products, brand, ASIN, SKU..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-11.5 w-full rounded-full border border-[#ddd6cb] bg-white pr-4 pl-11 text-sm text-[#374151] outline-none placeholder:text-[#9ca3af] focus:border-[#c7bfb2]"
          />
        </div>

        {error && (
          <div className="mb-5 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            <IconAlert size={18} />
            <span>{error}</span>
          </div>
        )}

        <div className="overflow-hidden rounded-[10px] border border-[#e7e1d7] bg-white">
          <div className="hidden lg:block">
            <div className="relative w-full overflow-x-auto">
              <table className="w-full caption-bottom text-sm">
                <thead className="border-b border-[#ece7de]">
                  <tr className="border-0 hover:bg-transparent">
                    <th className={thClass}>#</th>
                    <th className={thClass}>Image</th>
                    <th className={thClass}>
                      <div className="flex items-center gap-1">
                        Product name
                        <IconSort size={14} />
                      </div>
                    </th>
                    <th className={thClass}>Brand</th>
                    <th className={thClass}>DEFAULT SKU</th>
                    <th className={thClass}>ASIN</th>
                    <th className={thClass}>
                      <div className="flex items-center gap-1">
                        Selling Price
                        <IconSort size={14} />
                      </div>
                    </th>
                    <th className={thClass}>
                      <div className="flex items-center gap-1">
                        LHS Score
                        <IconSort size={14} />
                      </div>
                    </th>
                    <th className={thClass}>Fulfillment</th>
                    <th className={cn(thClass, "w-12 text-right")}>
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr className={cn(rowClass, "hover:bg-transparent")}>
                      <td
                        colSpan={10}
                        className="py-16 text-center text-sm text-[#6b7280]"
                      >
                        Loading products...
                      </td>
                    </tr>
                  ) : filteredProducts.length === 0 ? (
                    <tr className={cn(rowClass, "hover:bg-transparent")}>
                      <td colSpan={10} className="py-16 text-center">
                        <p className="text-lg text-[#9ca3af]">
                          No products match &quot;{search}&quot;
                        </p>
                        <button
                          type="button"
                          onClick={() => setSearch("")}
                          className="mt-5 rounded-lg border border-[#d6d3d1] bg-white px-5 py-2 text-sm text-[#374151] hover:bg-[#f9fafb]"
                        >
                          Clear search
                        </button>
                      </td>
                    </tr>
                  ) : (
                    filteredProducts.map((product, index) => (
                      <tr key={product.id} className={rowClass}>
                        <td className={tdClass}>{index + 1}</td>
                        <td className={tdClass}>
                          <img
                            src={product.image}
                            alt={product.product_name}
                            className="h-14 w-14 rounded-md border border-[#ebe7df] bg-[#f8f8f8] object-cover"
                          />
                        </td>
                        <td className={cn(tdClass, "whitespace-normal")}>
                          <p className="line-clamp-3 max-w-65 font-medium leading-6 text-[#1f2937]">
                            {product.product_name}
                          </p>
                        </td>
                        <td className={tdClass}>{product.brand}</td>
                        <td className={tdClass}>{product.default_sku}</td>
                        <td className={tdClass}>{product.asin}</td>
                        <td
                          className={cn(tdClass, "font-medium text-[#111827]")}
                        >
                          ${product.selling_price}
                        </td>
                        <td className={cn(tdClass, "text-[#9ca3af]")}>
                          {product.lhs_score}
                        </td>
                        <td className={cn(tdClass, "min-w-35")}>
                          {product.fulfillment}
                        </td>
                        <td className={cn(tdClass, "text-right")}>
                          <ProductRowActions
                            productId={product.id}
                            productName={product.product_name}
                          />
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:hidden">
            {loading ? (
              <div className="p-10 text-center text-[#6b7280]">
                Loading products...
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="p-10 text-center">
                <p className="text-lg text-[#9ca3af]">
                  No products match &quot;{search}&quot;
                </p>
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="mt-5 rounded-lg border border-[#d6d3d1] bg-white px-5 py-2 text-sm text-[#374151]"
                >
                  Clear search
                </button>
              </div>
            ) : (
              <div className="space-y-4 p-4">
                {filteredProducts.map((product, index) => (
                  <div
                    key={product.id}
                    className="rounded-2xl border border-[#e5e7eb] bg-white p-4"
                  >
                    <div className="flex gap-4">
                      <img
                        src={product.image}
                        alt={product.product_name}
                        className="h-20 w-20 rounded-xl border border-[#ebe7df] object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="line-clamp-2 text-[15px] font-semibold text-[#1f2937]">
                            {product.product_name}
                          </h3>
                          <ProductRowActions
                            productId={product.id}
                            productName={product.product_name}
                          />
                        </div>
                        <p className="mt-1 text-sm text-[#6b7280]">
                          {product.brand}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <span className="rounded-full bg-[#f3f4f6] px-3 py-1 text-xs font-medium text-[#374151]">
                            Score {product.lhs_score}
                          </span>
                          <span className="rounded-full bg-[#eff6ff] px-3 py-1 text-xs font-medium text-[#2563eb]">
                            {product.fulfillment}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-[#9ca3af]">SKU</p>
                        <p className="font-medium text-[#374151]">
                          {product.default_sku}
                        </p>
                      </div>
                      <div>
                        <p className="text-[#9ca3af]">ASIN</p>
                        <p className="font-medium text-[#374151]">
                          {product.asin}
                        </p>
                      </div>
                      <div>
                        <p className="text-[#9ca3af]">Price</p>
                        <p className="font-semibold text-[#111827]">
                          ${product.selling_price}
                        </p>
                      </div>
                      <div>
                        <p className="text-[#9ca3af]">#</p>
                        <p className="font-medium text-[#374151]">
                          {index + 1}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
