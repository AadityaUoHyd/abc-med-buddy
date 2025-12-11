/* eslint-disable react/prop-types */
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { backendApi } from "@/constant/Api"
import { setLoading, setUser } from "@/redux/slices/userSlice"
import axios from "axios"
import { useState } from "react"
import { useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"

const UpdateProfile = ({ user }) => {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [userData, setUserData] = useState({
        fullName: user?.fullName || "",
        email: user?.email || "",
        age: user?.age || "",
        gender: user?.gender || "",
        phone: user?.phone || "",
        address: user?.address || "",
        bloodGroup: user?.bloodGroup || "",
    })
    const [isOpen, setIsOpen] = useState(false)


    const onchangeHandler = (e) => {
        let name = e.target.name
        let value = e.target.value
        setUserData({ ...userData, [name]: value })
    }

    let axiosConfig = {
        withCredentials: true,
    }

    const updateHandler = async (e) => {
        e.preventDefault()
        console.log(userData);
        try {
            dispatch(setLoading(true))
            const { data } = await axios.put(
                `${backendApi}/api/v1/user/update/me`,
                userData,
                axiosConfig,
            )
            console.log(data);
            if (data.success) {
                dispatch(setUser(data?.user))
                toast.success(data?.message)
                setIsOpen(false)
                // Small delay before navigation to prevent flickering
                setTimeout(() => {
                    navigate('/profile')
                }, 100)
            }
            dispatch(setLoading(false))
        } catch (error) {
            console.log(error);
            dispatch(setLoading(false))
        }
    }

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button variant="outline">Edit Profile</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Edit profile</DialogTitle>
                    <DialogDescription>
                        Make changes to your profile here. Click save when youre done.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="fullName" className="text-left">
                            Full Name
                        </Label>
                        <Input
                            id="fullName"
                            name="fullName"
                            onChange={onchangeHandler}
                            value={userData?.fullName}
                            className="col-span-3"
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="email" className="text-left">
                            Email
                        </Label>
                        <Input
                            id="email"
                            name="email"
                            onChange={onchangeHandler}
                            value={userData?.email}
                            className="col-span-3"
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="phone" className="text-left">
                            Phone
                        </Label>
                        <Input
                            id="phone"
                            name="phone"
                            onChange={onchangeHandler}
                            value={userData?.phone}
                            className="col-span-3"
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="age" className="text-left">
                            Age
                        </Label>
                        <Input
                            id="age"
                            name="age"
                            type="number"
                            onChange={onchangeHandler}
                            value={userData?.age}
                            className="col-span-3"
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="gender" className="text-left">
                            Gender
                        </Label>
                        <Input
                            id="gender"
                            name="gender"
                            onChange={onchangeHandler}
                            value={userData?.gender}
                            className="col-span-3"
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="bloodGroup" className="text-left">
                            Blood Group
                        </Label>
                        <Input
                            id="bloodGroup"
                            name="bloodGroup"
                            onChange={onchangeHandler}
                            value={userData?.bloodGroup}
                            className="col-span-3"
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="address" className="text-left">
                            Address
                        </Label>
                        <Input
                            id="address"
                            name="address"
                            onChange={onchangeHandler}
                            value={userData?.address}
                            className="col-span-3"
                        />
                    </div>
                </div>
                <DialogFooter>
                    <Button type="submit" onClick={updateHandler} className="bg-blue-400 hover:bg-blue-500 text-white">Save</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default UpdateProfile