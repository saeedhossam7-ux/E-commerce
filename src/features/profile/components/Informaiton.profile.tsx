import Image from "next/image";
import {
    faArrowRight,
    faBell,
    faCamera,
    faChevronRight,
    faEnvelope,
    faGamepad,
    faHeadphones,
    faHeadset,
    faHeart,
    faLeaf,
    faLocationDot,
    faLock,
    faPhone,
    faShieldHalved,
    faShoePrints,
    faUser,

} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import avatar from "../../../assets/images/review-author.png";
import { useEffect, useState } from "react";
import Orders from "@/src/app/(platform)/orders/page";
import Link from "next/link";
import { getLoggedUserWishlist } from "../../wishlist/server/wishlist.action";
import { WishlistResponse } from "../../wishlist/types/wishlist.type";
import { lstat } from "fs";

const profileItems = [
    { label: "Full Name", value: "Saeed Hossam", icon: faUser },
    { label: "Email Address", value: "saeed@example.com", icon: faEnvelope },
    { label: "Phone Number", value: "+20 123 456 7890", icon: faPhone },
    { label: "Location", value: "Cairo, Egypt", icon: faLocationDot },
];

const favoriteProducts = [
    { label: "Headphones", icon: faHeadphones },
    { label: "Sneakers", icon: faShoePrints },
    { label: "Game controller", icon: faGamepad },
];
type PersonalInfoProps = {
    activeTab: string;
    setActiveTab: React.Dispatch<React.SetStateAction<string>>;
};
export default function InformaitonProfile({ activeTab, setActiveTab }: PersonalInfoProps) {
    const [wishlist, setWishlist] = useState<null | WishlistResponse>(null);
    useEffect(() => {
        let isMounted = true;

        const fetchWishlist = async () => {
            const response = await getLoggedUserWishlist();
            if (isMounted) {
                setWishlist(response);
            }
        };

        fetchWishlist();

        return () => {
            isMounted = false;
        };
    }, []);
    return (
        <main className=" px-4 dark:bg-gray-950 sm:px-6 lg:px-8">
            <div>
                <header className="relative flex min-h-40 items-center overflow-hidden rounded-2xl bg-gradient-to-r from-green-100 via-emerald-50 to-green-100 dark:from-green-900 dark:via-green-900 dark:to-green-900 px-5 py-6 sm:px-8">
                    <div className="relative z-10 flex items-center gap-5 sm:gap-7">
                        <div className="relative">
                            <Image
                                src={avatar}
                                alt="Profile avatar"
                                className="h-24 w-24 rounded-full border-2 border-white object-cover shadow-sm sm:h-32 sm:w-32"
                                priority
                            />
                            <span className="absolute bottom-0 right-0 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-green-600 text-white">
                                <FontAwesomeIcon icon={faCamera} className="h-4 w-4" />
                            </span>
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                                My Profile
                            </h1>
                            <p className="mt-2 text-sm text-slate-700 sm:text-base">
                                Manage your account information and preferences
                            </p>
                        </div>
                    </div>
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-2 -top-8 hidden h-56 w-[38%] items-center justify-center text-green-500/40 sm:flex"
                    >
                        <FontAwesomeIcon icon={faLeaf} className="absolute right-8 top-2 h-24 w-24 rotate-12" />
                        <FontAwesomeIcon icon={faLeaf} className="absolute right-28 top-12 h-20 w-20 -rotate-45 text-green-500/60" />
                        <FontAwesomeIcon icon={faLeaf} className="absolute right-48 top-20 h-16 w-16 rotate-45 text-emerald-400/70" />
                        <FontAwesomeIcon icon={faLeaf} className="absolute right-4 top-28 h-20 w-20 -rotate-12 text-emerald-500/50" />
                    </div>
                </header>

                <div className="mt-5 grid gap-4 ">

                    <div className="space-y-4">
                        <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-6">
                            <div className="flex flex-wrap items-center justify-between gap-4">
                                <div className="flex items-center gap-4">
                                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-green-50 text-green-600 dark:bg-green-950/50">
                                        <FontAwesomeIcon icon={faUser} className="h-5 w-5" />
                                    </span>
                                    <div>
                                        <h2 className="cursor-pointer text-xl font-bold text-slate-900 dark:text-white">
                                            Edit Profile
                                        </h2>
                                        <p className="text-sm text-slate-500 dark:text-gray-400">
                                            Update your personal details
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6 grid gap-6 md:grid-cols-[220px_minmax(0,1fr)] md:gap-8">
                                <div className="flex flex-col items-center justify-center border-b border-slate-200 pb-6 dark:border-gray-700 md:border-b-0 md:border-r md:pb-0 md:pr-8">
                                    <Image
                                        src={avatar}
                                        alt="Saeed Hossam"
                                        className="h-36 w-36 rounded-full object-cover ring-4 ring-green-100 dark:ring-green-950"
                                    />
                                </div>

                                <form className="grid content-start gap-4 sm:grid-cols-2">
                                    {profileItems.map((item) => (
                                        <label key={item.label} className="block">
                                            <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-gray-300">
                                                {item.label}
                                            </span>
                                            <span className="relative block">
                                                <FontAwesomeIcon
                                                    icon={item.icon}
                                                    className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                                                />
                                                <input
                                                    type="text"
                                                    value={item.value}
                                                    readOnly
                                                    className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:focus:ring-green-950"
                                                />
                                            </span>
                                        </label>
                                    ))}

                                </form>
                            </div>
                        </section>

                        <div className="grid gap-4 xl:grid-cols-2">
                            <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-6">
                                <div className="flex items-center gap-4">
                                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-green-50 text-green-700 dark:bg-green-950/50 dark:text-green-400">
                                        <FontAwesomeIcon
                                            icon={faShieldHalved}
                                            className="h-6 w-6"
                                        />
                                    </span>
                                    <div>
                                        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                                            Account Security
                                        </h2>
                                        <p className="text-sm text-slate-500 dark:text-gray-400">
                                            Keep your account safe
                                        </p>
                                    </div>
                                </div>
                                <div className="cursor-pointer mt-4 flex items-center gap-4 rounded-2xl border border-slate-100 p-4 dark:border-gray-800" onClick={() => { setActiveTab("Change Password") }}>
                                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-green-50 text-green-600 dark:bg-green-950/50">
                                        <FontAwesomeIcon icon={faLock} className="h-4 w-4" />
                                    </span>
                                    <span className="flex-1 font-semibold text-slate-800 dark:text-gray-100">
                                        Change Password
                                    </span>
                                    <FontAwesomeIcon
                                        icon={faChevronRight}
                                        className="h-4 w-4 text-green-600"
                                    />
                                </div>
                            </section>

                            <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-6">
                                <div className="flex items-center justify-between gap-3">
                                    <div className="flex items-center gap-3">
                                        <FontAwesomeIcon
                                            icon={faHeart}
                                            className="w-6 h-6 p-2 rounded-xl bg-red-100 text-red-600 mr-2 text-2xl"
                                        />
                                        <div>
                                            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                                                My Wishlist
                                            </h2>
                                            <p className="text-sm text-slate-500 dark:text-gray-400">
                                                Your favorite products
                                            </p>
                                        </div>
                                    </div>
                                    <Link href={'/wishlist'}>
                                        <button
                                            type="button"
                                            className="cursor-pointer inline-flex shrink-0 items-center gap-2 rounded-full border border-green-600 px-3 py-2 text-sm font-semibold text-green-700 transition-colors hover:bg-green-50 dark:text-green-400 dark:hover:bg-green-950/50"
                                        >
                                            View All
                                            <FontAwesomeIcon icon={faArrowRight} className="h-3.5 w-3.5" />
                                        </button></Link>
                                </div>
                                <ul className="mt-4 grid grid-cols-4 gap-2 sm:gap-3">
                                    {wishlist?.data.slice(-4).reverse().map((product) => (
                                        <li
                                            key={product.title}
                                            aria-label={product.title}
                                            className="relative shadow-xl flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-slate-100 text-slate-700 dark:bg-gray-800 dark:text-gray-200"
                                        >
                                            <Image
                                                src={product.imageCover}
                                                alt={product.title}
                                                fill
                                                className="object-cover rounded-2xl"
                                            />
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
