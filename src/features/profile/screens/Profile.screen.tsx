"use client";

import { useState } from "react";
import PersonalInfo from "../components/Informaiton.profile";
import { faChevronRight, faHeadset, faLock, faShieldHalved, faTruck, faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Orders from "@/src/app/(platform)/orders/page";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ChangePassword from "../components/ChangePassword";
import { ChangeInformationSchemaType } from "../schema/ChangeInformation.Schema";

const sidebarItems = [
    { label: "Personal Information", icon: faUser },
    { label: "Change Password", icon: faLock },
    { label: "Addresses", icon: faShieldHalved },
    { label: "My Orders", icon: faTruck },
    { label: "Privacy & Security", icon: faShieldHalved },
];

export default function ProfilePage({ initialUser }:{initialUser:ChangeInformationSchemaType}) {
    const router = useRouter()
    const [activeTab, setActiveTab] = useState('Personal Information');


    return (
        <div className="grid gap-6 p-6 lg:grid-cols-[20%_80%]">

            {/* Navigation Buttons */}
            <aside className="self-start rounded-2xl border border-slate-100 bg-white p-4 shadow-lg dark:border-gray-800 dark:bg-gray-900 sm:p-5">
                <nav aria-label="Profile sections">
                    <ul className="space-y-1.5">
                        {sidebarItems.map((item) => (
                            <li key={item.label} onClick={() => {
                                if (item.label === "Privacy & Security") {
                                    router.push("/privacy-policy");
                                    return;
                                }
                                setActiveTab(item.label);
                            }}>
                                <div
                                    className={`cursor-pointer flex items-center gap-4 rounded-full px-4 py-3 text-sm font-semibold sm:text-base ${activeTab === item.label
                                        ? "bg-green-600 text-white shadow-sm"
                                        : "text-slate-700 dark:text-gray-200"
                                        }`}
                                >
                                    <FontAwesomeIcon icon={item.icon} className="h-5 w-5" />
                                    <span>{item.label}</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="mt-6 flex items-center gap-4 rounded-2xl bg-green-50 p-4 dark:bg-green-950/40">
                    <FontAwesomeIcon
                        icon={faHeadset}
                        className="h-8 w-8 shrink-0 text-green-600"
                    />
                    <div className="min-w-0 flex-1">
                        <h2 className="font-semibold text-slate-900 dark:text-white">
                            Need Help?
                        </h2>
                        <Link href={'/contact'} className="text-sm text-slate-600 dark:text-gray-300">
                            Contact us anytime
                        </Link>
                    </div>
                    <FontAwesomeIcon
                        icon={faChevronRight}
                        className="h-4 w-4 text-green-700"
                    />
                </div>
            </aside>

            {/* Display Component */}
            <div>

                {activeTab === "Personal Information" && <PersonalInfo activeTab={activeTab} setActiveTab={setActiveTab} initialUser={initialUser}/>}

                {/* {activeTab === "Addresses" && <Addresses />} */}

                {activeTab === "My Orders" && <Orders />}

                {activeTab === "Change Password" && <ChangePassword/>}


            </div>

        </div>
    );
}