"use client"

import { useState, useEffect } from "react"
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { addTestCustomer } from "@/app/actions/addCustomer"
import { getAllCustomersByEmail } from "@/app/actions/getAllCustomers"
import { generateMastercardURL } from "@/app/actions/generateMastercardURL"
import type { TargetCustomer } from "@/core/ports/TargetCustomerRepository"

export default function ConnectPageClient() {
  const [username, setUsername] = useState("")
  const [customers, setCustomers] = useState<TargetCustomer[]>([])
  const [loading, setLoading] = useState(true)

  const fetchCustomers = async () => {
    try {
      setLoading(true)
      const result = await getAllCustomersByEmail()
      if (result.success) {
        setCustomers(result.customers)
      }
    } catch (error) {
      console.error("Error fetching customers:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCustomers()
  }, [])



  const handleCreate = async () => {
    try {
      const result = await addTestCustomer(username)

      if (result.success) {
        alert("Customer created successfully!")
        setUsername("")
        await fetchCustomers() // Refresh the list
      } else {
        alert("Failed to create customer.")
      }

    } catch (error) {
      console.error(error)
      alert("Error creating customer.")
    }
  }

  const handleCustomerClick = async (customerId: string) => {
    try {
      const result = await generateMastercardURL(customerId)

      if (result.success) {
        // Redirect user to the Mastercard Connect URL
        window.location.href = result.link
      } else {
        alert("Failed to generate Mastercard URL: " + result.error)
      }
    } catch (error) {
      console.error("Error generating Mastercard URL:", error)
      alert("Error generating Mastercard URL.")
    }
  }

  return (
    <div className="min-h-screen w-full p-8 flex flex-col gap-10 z-1">
      

      <section className="space-y-4">
        <h1 className="text-2xl font-semibold text-gray-50">Create Account</h1>
        <div className="flex flex-col gap-2 max-w-xs">
          <Input
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <Button onClick={handleCreate}>Create</Button>
        </div>
      </section>

      <section className="space-y-4">
        <h1 className="text-2xl font-semibold text-gray-50">All Target Customers</h1>
        {loading ? (
          <p className="text-gray-400">Loading customers...</p>
        ) : customers.length === 0 ? (
          <p className="text-gray-400">No customers found.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {customers.map((customer, index) => (
              <div 
                key={`${customer.customerId}-${index}`}
                className="bg-gray-800 p-4 rounded-lg border border-gray-700 cursor-pointer hover:bg-gray-750 hover:border-gray-600 transition-colors"
                onClick={() => handleCustomerClick(customer.customerId)}
              >
                <p className="text-gray-50">
                  <span className="font-semibold">Username:</span> {customer.username}
                </p>
                <p className="text-gray-50">
                  <span className="font-semibold">Customer ID:</span> {customer.customerId}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}