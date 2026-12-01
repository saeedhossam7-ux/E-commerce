import {
    faArrowRotateRight,
    faCheckCircle,
    faChevronRight,
    faEye,
    faEyeSlash,
    faHouse,
    faLeaf,
    faLightbulb,
    faLock,
    faShieldHalved,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { ChangePasswordSchema, ChangePasswordType } from "../schema/ChangePassword.Schema";
import { zodResolver } from "@hookform/resolvers/zod";
import ChangePasswordAction from "../server/ChangePassword.action";
import { toast } from "react-toastify";
import { setToken } from "../../auth/server/auth.action";

const passwordTips = [
    "Use at least 8 characters",
    "Include numbers & letters",
    "Avoid common passwords",
];

export default function ChangePassword() {
    const [isShow, setIsShow] = useState<{
        current?: boolean;
        new?: boolean;
        confirm?: boolean;
    }>({});

    function toggle(field: "current" | "new" | "confirm") {
        setIsShow((prev) => ({
            ...prev,
            [field]: !prev[field],
        }));
    }
    const { register, handleSubmit, formState: { errors }, reset } = useForm({
        defaultValues: {
            currentPassword: '',
            password: '',
            rePassword: ''
        },
        resolver: zodResolver(ChangePasswordSchema),
        mode: "onChange",
        reValidateMode: "onSubmit",
    })
    const onSubmit: SubmitHandler<ChangePasswordType> = async (values) => {
        try {
            const response = await ChangePasswordAction(values);
            if (response?.success) {
                await setToken(response.data.token);
                reset()
                setIsShow({});
                toast.success(response.message)
            } else {
                toast.error(response?.message)
            }
        } catch (error) {
            toast.error("something went wrong")
        }



    }
    return (
        <main className="space-y-4 px-4 dark:bg-gray-950 sm:px-6 lg:px-8">
            <header className="relative flex min-h-20 items-center justify-between gap-4 overflow-hidden rounded-2xl bg-gradient-to-r from-green-100 via-emerald-50 to-green-100 px-5 py-4 dark:from-green-950 dark:via-green-900 dark:to-green-950 sm:px-7">
                <div className="relative z-10 flex items-center gap-4">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white bg-green-50 text-green-600 shadow-sm dark:border-green-800 dark:bg-green-900">
                        <FontAwesomeIcon icon={faLock} className="h-7 w-7" />
                    </span>
                    <div>
                        <h1 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                            Change Password
                        </h1>
                        <p className="text-sm text-slate-700 dark:text-gray-300">
                            Keep your account secure
                        </p>
                    </div>
                </div>
                <nav
                    aria-label="Breadcrumb"
                    className="relative z-10 hidden items-center gap-1 text-sm font-medium text-slate-600 dark:text-gray-300 sm:flex"
                >
                    <FontAwesomeIcon icon={faHouse} className="h-3 w-3" />
                    <span>Profile</span>
                    <FontAwesomeIcon icon={faChevronRight} className="h-2.5 w-2.5" />
                    <span className="text-green-700 dark:text-green-400">
                        Change Password
                    </span>
                </nav>
                <FontAwesomeIcon
                    aria-hidden="true"
                    icon={faLeaf}
                    className="absolute -right-4 -top-8 h-28 w-28 rotate-12 text-green-500/10"
                />
            </header>

            <div className="grid gap-4 xl:grid-cols-[minmax(0,1.7fr)_minmax(220px,1fr)]">
                <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-6">
                    <div className="mb-5 flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-50 text-green-600 dark:bg-green-950/50">
                            <FontAwesomeIcon
                                icon={faShieldHalved}
                                className="h-4 w-4"
                            />
                        </span>
                        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                            Password Form
                        </h2>
                    </div>

                    <form className="space-y-3" onSubmit={handleSubmit(onSubmit)}>
                        {/* Current Password */}
                        <label className="relative block">
                            <span className="sr-only">Current Password</span>
                            <FontAwesomeIcon
                                icon={faLock}
                                className="pointer-events-none absolute left-4 top-6 h-4 w-4 -translate-y-1/2 text-slate-500 dark:text-gray-400"
                            />
                            <input
                                type={isShow.current ? "text" : "password"}
                                placeholder="Current Password"
                                {...register("currentPassword")}
                                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-500 focus:border-green-500 focus:ring-2 focus:ring-green-100 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-400 dark:focus:ring-green-950"
                            />
                            {errors.currentPassword && (
                                <p className="text-red-600 text-sm mt-1">
                                    *{errors.currentPassword.message}
                                </p>
                            )}
                            <FontAwesomeIcon
                                onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    toggle("current");
                                }}
                                aria-hidden="true"
                                icon={isShow.current ? faEye : faEyeSlash}
                                className="absolute right-4 top-6 h-4 w-4 -translate-y-1/2 cursor-pointer text-slate-500 dark:text-gray-400"
                            />
                        </label>

                        {/* New Password */}
                        <label className="relative block">
                            <span className="sr-only">New Password</span>
                            <FontAwesomeIcon
                                icon={faLock}
                                className="pointer-events-none absolute left-4 top-6 h-4 w-4 -translate-y-1/2 text-slate-500 dark:text-gray-400"
                            />
                            <input
                                type={isShow.new ? "text" : "password"}
                                placeholder="New Password"
                                {...register("password")}
                                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-500 focus:border-green-500 focus:ring-2 focus:ring-green-100 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-400 dark:focus:ring-green-950"
                            />
                            {errors.password && (
                                <p className="text-red-600 text-sm mt-1">
                                    *{errors.password.message}
                                </p>
                            )}
                            <FontAwesomeIcon
                                onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    toggle("new");
                                }}
                                aria-hidden="true"
                                icon={isShow.new ? faEye : faEyeSlash}
                                className="absolute right-4 top-6 h-4 w-4 -translate-y-1/2 cursor-pointer text-slate-500 dark:text-gray-400"
                            />
                        </label>

                        {/* Confirm New Password */}
                        <label className="relative block">
                            <span className="sr-only">Confirm New Password</span>
                            <FontAwesomeIcon
                                icon={faLock}
                                className="pointer-events-none absolute left-4 top-6 h-4 w-4 -translate-y-1/2 text-slate-500 dark:text-gray-400"
                            />
                            <input
                                type={isShow.confirm ? "text" : "password"}
                                placeholder="Confirm New Password"
                                {...register("rePassword")}
                                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-500 focus:border-green-500 focus:ring-2 focus:ring-green-100 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-400 dark:focus:ring-green-950"
                            />
                            {errors.rePassword && (
                                <p className="text-red-600 text-sm mt-1">
                                    *{errors.rePassword.message}
                                </p>
                            )}
                            <FontAwesomeIcon
                                onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    toggle("confirm");
                                }}
                                aria-hidden="true"
                                icon={isShow.confirm ? faEye : faEyeSlash}
                                className="absolute right-4 top-6 h-4 w-4 -translate-y-1/2 cursor-pointer text-slate-500 dark:text-gray-400"
                            />
                        </label>

                        <button
                            type="submit"
                            className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-green-700"
                        >
                            <FontAwesomeIcon icon={faArrowRotateRight} className="h-4 w-4" />
                            Update Password
                        </button>
                    </form>
                </section>

                <aside className="space-y-4">
                    <section className="rounded-2xl bg-green-50 p-5 dark:bg-green-950/40">
                        <div className="mb-3 flex items-center gap-3 text-green-700 dark:text-green-400">
                            <FontAwesomeIcon icon={faLightbulb} className="h-5 w-5" />
                            <h2 className="font-bold">Password Tips</h2>
                        </div>
                        <ul className="space-y-2.5">
                            {passwordTips.map((tip) => (
                                <li
                                    key={tip}
                                    className="flex items-center gap-3 text-sm text-slate-700 dark:text-gray-200"
                                >
                                    <FontAwesomeIcon
                                        icon={faCheckCircle}
                                        className="h-4 w-4 shrink-0 text-green-600"
                                    />
                                    {tip}
                                </li>
                            ))}
                        </ul>
                    </section>

                    <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-50 via-green-50/90 to-emerald-100/80 dark:from-emerald-950/60 dark:via-slate-900 dark:to-emerald-900/40">
                        {/* Soft botanical blobs / leaves */}
                        <div className="pointer-events-none absolute -bottom-6 -left-4 h-36 w-24 -rotate-25 rounded-full bg-emerald-300/35 blur-xl dark:bg-emerald-500/15" />
                        <div className="pointer-events-none absolute -bottom-6 -right-4 h-36 w-24 rotate-25 rounded-full bg-emerald-300/35 blur-xl dark:bg-emerald-500/15" />
                        <div className="pointer-events-none absolute top-3 left-1/4 h-24 w-24 rounded-full bg-lime-200/40 blur-2xl dark:bg-emerald-400/10" />

                        {/* Shield + Lock SVG */}
                        <svg
                            viewBox="0 0 120 136"
                            className="relative z-10 h-28 w-28 drop-shadow-[0_14px_24px_rgba(16,185,129,0.28)]"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                        >
                            <defs>
                                <linearGradient id="shieldGrad" x1="20" y1="10" x2="100" y2="126" gradientUnits="userSpaceOnUse">
                                    <stop offset="0%" stopColor="#22C55E" />
                                    <stop offset="55%" stopColor="#16A34A" />
                                    <stop offset="100%" stopColor="#15803D" />
                                </linearGradient>
                            </defs>

                            {/* Shield Body */}
                            <path
                                d="M60 8L102 24V60C102 91.5 84.2 115.4 60 126C35.8 115.4 18 91.5 18 60V24L60 8Z"
                                fill="url(#shieldGrad)"
                            />

                            {/* Lock Shackle */}
                            <path
                                d="M45 58V47C45 38.7157 51.7157 32 60 32C68.2843 32 75 38.7157 75 47V58"
                                stroke="#FFFFFF"
                                strokeWidth="8.5"
                                strokeLinecap="round"
                            />

                            {/* Lock Body */}
                            <rect x="38" y="56" width="44" height="36" rx="9" fill="#FFFFFF" />

                            {/* Keyhole */}
                            <circle cx="60" cy="70" r="4.5" fill="#15803D" />
                            <path d="M58 72H62L63.5 80H56.5L58 72Z" fill="#15803D" />
                        </svg>
                    </div>
                </aside>
            </div>
        </main>
    );
}
