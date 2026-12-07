import Image from "next/image";
import {
    faArrowRight,
    faCamera,
    faChevronRight,
    faEnvelope,
    faHeart,
    faLeaf,
    faLock,
    faPhone,
    faShieldHalved,
    faUser,

} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import avatar from "../../../assets/images/review-author.png";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getLoggedUserWishlist } from "../../wishlist/server/wishlist.action";
import { WishlistResponse } from "../../wishlist/types/wishlist.type";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChangeInformationSchema, ChangeInformationSchemaType } from "../schema/ChangeInformation.Schema";
import ChangeInformation from "../server/ChangeInformation";
import { toast } from "react-toastify";
import { setUserInfoCookie } from "../../auth/server/auth.action";
import { useRouter } from "next/navigation";

type PersonalInfoProps = {
    activeTab: string;
    setActiveTab: React.Dispatch<React.SetStateAction<string>>;
    initialUser: ChangeInformationSchemaType
};
export default function InformaitonProfile({ activeTab, setActiveTab, initialUser }: PersonalInfoProps) {
    const [wishlist, setWishlist] = useState<null | WishlistResponse>(null);
    const [isChangingInfo, setIsChangingInfo] = useState(false);
    const router = useRouter()
    function handleChangeInfo() {
        setIsChangingInfo(!isChangingInfo);
    }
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

    const { handleSubmit, register, formState: { errors }, reset, } = useForm({
        defaultValues: {
            name: initialUser.name,
            email: initialUser.email,
            phone: initialUser.phone
        },
        resolver: zodResolver(ChangeInformationSchema),
        mode: 'onChange',
        reValidateMode: 'onChange'
    })
    const onSubmit: SubmitHandler<ChangeInformationSchemaType> = async (values) => {
        const response = await ChangeInformation(values)

        if (response.message === 'success') {
            toast.success('Information updated successfully')
            setIsChangingInfo(false)
            const updatedUser = {
                name: response.user?.name ?? values.name,
                email: response.user?.email ?? values.email,
                phone: response.user?.phone ?? values.phone,
            };
            await setUserInfoCookie(updatedUser);
            reset(updatedUser);
            router.refresh();
        } else {
            toast.error('Failed to update information')
        }
    }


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

                                <form className="grid content-start gap-4 sm:grid-cols-1" onSubmit={handleSubmit(onSubmit)}>
                                    <label key='Full Name' className="block">
                                        <span className="mb-1 block text-sm font-medium text-slate-700 dark:text-gray-300">
                                            Full Name
                                        </span>
                                        <span className="relative block">
                                            <FontAwesomeIcon
                                                icon={faUser}
                                                className="pointer-events-none absolute left-4 top-6 h-4 w-4 -translate-y-1/2 text-slate-400"
                                            />
                                            <input
                                                type="text"
                                                {...register('name')}
                                                disabled={!isChangingInfo}
                                                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:focus:ring-green-950"
                                            />
                                            {errors.name && <span className="text-red-500 text-sm">{errors.name.message}</span>}
                                        </span>
                                    </label>
                                    <label key='Email Address' className="block">
                                        <span className="mb-1 block text-sm font-medium text-slate-700 dark:text-gray-300">
                                            Email Address
                                        </span>
                                        <span className="relative block">
                                            <FontAwesomeIcon
                                                icon={faEnvelope}
                                                className="pointer-events-none absolute left-4 top-6 h-4 w-4 -translate-y-1/2 text-slate-400"
                                            />
                                            <input
                                                type="text"
                                                {...register('email')}
                                                disabled={!isChangingInfo}
                                                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:focus:ring-green-950"
                                            />
                                            {errors.email && <span className="text-red-500 text-sm">{errors.email.message}</span>}
                                        </span>
                                    </label>
                                    <label key='Phone Number' className="block">
                                        <span className="mb-1 block text-sm font-medium text-slate-700 dark:text-gray-300">
                                            Phone Number
                                        </span>
                                        <span className="relative block">
                                            <FontAwesomeIcon
                                                icon={faPhone}
                                                className="pointer-events-none absolute left-4 top-6 h-4 w-4 -translate-y-1/2 text-slate-400"
                                            />
                                            <input
                                                type="text"
                                                {...register('phone')}
                                                disabled={!isChangingInfo}
                                                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:focus:ring-green-950"
                                            />
                                            {errors.phone && <span className="text-red-500 text-sm">{errors.phone.message}</span>}
                                        </span>
                                    </label>
                                    {isChangingInfo ? <>
                                        <div className="space-y-2 sm:space-y-0 sm:flex sm:gap-2">
                                            <button type="submit" className="w-full cursor-pointer rounded-xl bg-green-500 py-3 px-4 text-sm font-medium text-white hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-100 dark:focus:ring-green-950">
                                                Save Changes
                                            </button>
                                            <button type="button" className="w-full cursor-pointer rounded-xl bg-slate-500 py-3 px-4 text-sm font-medium text-white hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-slate-100 dark:focus:ring-slate-950" onClick={() => {
                                                if (Object.keys(errors).length === 0) {
                                                    handleChangeInfo()
                                                }

                                            }}>
                                                Cancel
                                            </button>
                                        </div>
                                    </> : <button type="button" className="w-full cursor-pointer rounded-xl bg-green-500 py-3 px-4 text-sm font-medium text-white hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-100 dark:focus:ring-green-950" onClick={handleChangeInfo}>
                                        Change information
                                    </button>}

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
