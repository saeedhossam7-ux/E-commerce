import { getUserInfoCookie} from "@/src/features/auth/server/auth.action";
import ProfileScreen from "@/src/features/profile/screens/Profile.screen";

export default async function Profile() {
    const initialUser = await getUserInfoCookie();
    return <>
    <ProfileScreen initialUser={initialUser}/>
    </>;
}