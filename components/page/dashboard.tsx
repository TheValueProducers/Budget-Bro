"use client"

import '@/app/globals.css'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { BarChart, Bar, XAxis, YAxis } from 'recharts'

export default function DashboardPage(){
    // Mock data for accounts
    const accounts = [
        { id: 1, name: 'Checking Account', balance: '$2,450.00' },
        { id: 2, name: 'Savings Account', balance: '$8,920.50' },
        { id: 3, name: 'Investment Account', balance: '$15,300.00' },
    ]

    // Mock data for spending chart
    const spendingData = [
        { month: 'Jan', amount: 1200 },
        { month: 'Feb', amount: 1100 },
        { month: 'Mar', amount: 1300 },
        { month: 'Apr', amount: 1000 },
        { month: 'May', amount: 1150 },
        { month: 'Jun', amount: 1250 },
    ]

    const chartConfig = {
        amount: {
            label: 'Amount',
            color: '#8884d8',
        },
    }

    return(
        <div className="min-h-screen w-full p-8 z-1 flex flex-col">
            {/* Welcome Section */}
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-gray-50 mb-2">Welcome Back</h1>
                <h2 className="text-2xl font-semibold text-gray-50 mb-4">Here's your spending summary</h2>
            </div>

            {/* Spending Pattern Section */}
            <div className="mb-8">
                <h3 className="text-xl font-medium text-gray-50 mb-4">Spending Pattern</h3>
                <Card>
                    <CardContent>
                        <ChartContainer config={chartConfig} className="h-[300px]">
                            <BarChart data={spendingData}>
                                <XAxis dataKey="month" />
                                <YAxis />
                                <ChartTooltip />
                                <Bar dataKey="amount" fill="var(--color-amount)" />
                            </BarChart>
                        </ChartContainer>
                    </CardContent>
                </Card>
            </div>

            {/* Compared to Last Month Section */}
            <div>
                <h3 className="text-xl font-medium text-gray-50 mb-4">Compared to Last Month</h3>
                <ul className="space-y-2">
                    <li className="flex items-center">
                        <Badge variant="secondary">$300 Saved</Badge>
                    </li>
                    <li className="flex items-center">
                        <Badge variant="secondary">20% increase in investment spending</Badge>
                    </li>
                    <li className="flex items-center">
                        <Badge variant="secondary">50% reduction on entertainment</Badge>
                    </li>
                </ul>
            </div>
        </div>
    )
}