import { useEffect, useState } from "react";
import api from "../services/api";
import OwnerLayout from "../layouts/OwnerLayout";

export default function OwnerRevenue() {

    const user = JSON.parse(localStorage.getItem("user"));

    const [dashboard, setDashboard] = useState({
        totalRevenue: 0,
        paidBookings: 0,
        pendingPayments: 0,
        totalBookings: 0
    });

    useEffect(() => {
        loadRevenueDashboard();
    }, []);

    const loadRevenueDashboard = async () => {

        try {

            const res = await api.get(
                `/owner/revenue/${user.id}`
            );

            setDashboard(res.data);

        } catch (error) {

            console.log(error);

        }

    };

    const cards = [

        {
            title: "Total Revenue",
            value: `₹${dashboard.totalRevenue}`,
            color: "bg-green-600",
            icon: "💰"
        },

        {
            title: "Paid Bookings",
            value: dashboard.paidBookings,
            color: "bg-blue-600",
            icon: "💳"
        },

        {
            title: "Pending Payments",
            value: dashboard.pendingPayments,
            color: "bg-yellow-500",
            icon: "⏳"
        },

        {
            title: "Total Bookings",
            value: dashboard.totalBookings,
            color: "bg-purple-600",
            icon: "📋"
        }

    ];

    return (

        <OwnerLayout>

            <h1 className="text-4xl font-bold text-gray-800 mb-8">
                Revenue Dashboard
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

                {
                    cards.map((card, index) => (

                        <div
                            key={index}
                            className={`${card.color} text-white rounded-xl shadow-lg p-6`}
                        >

                            <div className="text-5xl">
                                {card.icon}
                            </div>

                            <h2 className="mt-4 text-lg">
                                {card.title}
                            </h2>

                            <p className="text-3xl font-bold mt-2">
                                {card.value}
                            </p>

                        </div>

                    ))
                }

            </div>

        </OwnerLayout>

    );

}