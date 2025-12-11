import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { axiosInstance } from '@/constant/axios';
import { toast } from 'react-toastify';

const CreateForms = () => {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(false);
  
  // Form states
  const [userForm, setUserForm] = useState({
    role: 'patient',
    fullName: '',
    email: '',
    password: '',
    phone: '',
    age: '',
    gender: '',
    bloodGroup: '',
    address: ''
  });

  const [doctorForm, setDoctorForm] = useState({
    role: 'doctor',
    fullName: '',
    email: '',
    password: '',
    department: '',
    qualifications: '',
    experienceYears: '',
    phone: '',
    age: '',
    address: '',
    gender: '',
    bloodGroup: '',
    availableDays: [],
    availableTimes: '',
    description: '',
    bio: ''
  });

  const [departmentForm, setDepartmentForm] = useState({
    name: '',
    description: '',
    headOfDepartment: '',
    location: '',
    deptContactNumber: ''
  });

  // Fetch departments for dropdown
  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    try {
      const { data } = await axiosInstance.get('/v1/public/departments');
      if (data.success) {
        setDepartments(data.data);
      }
    } catch (error) {
      console.error('Error fetching departments:', error);
      toast.error('Failed to fetch departments');
    }
  };

  // Handle user creation
  const handleCreateUser = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const { data } = await axiosInstance.post('/admin/create-user', userForm);
      
      if (data.success) {
        toast.success('User created successfully');
        // Reset form
        setUserForm({
          role: 'patient',
          fullName: '',
          email: '',
          password: '',
          phone: '',
          age: '',
          gender: '',
          bloodGroup: '',
          address: ''
        });
      }
    } catch (error) {
      console.error('Error creating user:', error);
      toast.error(error.response?.data?.message || 'Failed to create user');
    } finally {
      setLoading(false);
    }
  };

  // Handle doctor creation
  const handleCreateDoctor = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const { data } = await axiosInstance.post('/admin/create-user', doctorForm);
      
      if (data.success) {
        toast.success('Doctor created successfully');
        // Reset form
        setDoctorForm({
          role: 'doctor',
          fullName: '',
          email: '',
          password: '',
          department: '',
          qualifications: '',
          experienceYears: '',
          phone: '',
          age: '',
          address: '',
          gender: '',
          bloodGroup: '',
          availableDays: [],
          availableTimes: '',
          description: '',
          bio: ''
        });
      }
    } catch (error) {
      console.error('Error creating doctor:', error);
      toast.error(error.response?.data?.message || 'Failed to create doctor');
    } finally {
      setLoading(false);
    }
  };

  // Handle department creation
  const handleCreateDepartment = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const { data } = await axiosInstance.post('/v1/departments', departmentForm);
      
      if (data.success) {
        toast.success('Department created successfully');
        fetchDepartments(); // Refresh departments list
        // Reset form
        setDepartmentForm({
          name: '',
          description: '',
          headOfDepartment: '',
          location: '',
          deptContactNumber: ''
        });
      }
    } catch (error) {
      console.error('Error creating department:', error);
      toast.error(error.response?.data?.message || 'Failed to create department');
    } finally {
      setLoading(false);
    }
  };

  // Handle available days selection for doctors
  const handleDayToggle = (day) => {
    setDoctorForm(prev => ({
      ...prev,
      availableDays: prev.availableDays.includes(day)
        ? prev.availableDays.filter(d => d !== day)
        : [...prev.availableDays, day]
    }));
  };

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const genders = ['Male', 'Female', 'Other'];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Create New</h1>
        <p className="text-gray-500 mt-2">Create users, doctors, and departments</p>
      </div>

      <Tabs defaultValue="user" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="user">Create User</TabsTrigger>
          <TabsTrigger value="doctor">Create Doctor</TabsTrigger>
          <TabsTrigger value="department">Create Department</TabsTrigger>
        </TabsList>

        {/* Create User Tab */}
        <TabsContent value="user">
          <Card>
            <CardHeader>
              <CardTitle>Create New User (Patient)</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleCreateUser} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input
                      id="fullName"
                      value={userForm.fullName}
                      onChange={(e) => setUserForm(prev => ({ ...prev, fullName: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={userForm.email}
                      onChange={(e) => setUserForm(prev => ({ ...prev, email: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      value={userForm.password}
                      onChange={(e) => setUserForm(prev => ({ ...prev, password: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      value={userForm.phone}
                      onChange={(e) => setUserForm(prev => ({ ...prev, phone: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="age">Age</Label>
                    <Input
                      id="age"
                      type="number"
                      value={userForm.age}
                      onChange={(e) => setUserForm(prev => ({ ...prev, age: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="gender">Gender</Label>
                    <Select value={userForm.gender} onValueChange={(value) => setUserForm(prev => ({ ...prev, gender: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        {genders.map(gender => (
                          <SelectItem key={gender} value={gender}>{gender}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="bloodGroup">Blood Group</Label>
                    <Select value={userForm.bloodGroup} onValueChange={(value) => setUserForm(prev => ({ ...prev, bloodGroup: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select blood group" />
                      </SelectTrigger>
                      <SelectContent>
                        {bloodGroups.map(group => (
                          <SelectItem key={group} value={group}>{group}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      value={userForm.address}
                      onChange={(e) => setUserForm(prev => ({ ...prev, address: e.target.value }))}
                      required
                    />
                  </div>
                </div>
                <Button type="submit" disabled={loading} className="w-full">
                  {loading ? 'Creating...' : 'Create User'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Create Doctor Tab */}
        <TabsContent value="doctor">
          <Card>
            <CardHeader>
              <CardTitle>Create New Doctor</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleCreateDoctor} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="doctorFullName">Full Name</Label>
                    <Input
                      id="doctorFullName"
                      value={doctorForm.fullName}
                      onChange={(e) => setDoctorForm(prev => ({ ...prev, fullName: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="doctorEmail">Email</Label>
                    <Input
                      id="doctorEmail"
                      type="email"
                      value={doctorForm.email}
                      onChange={(e) => setDoctorForm(prev => ({ ...prev, email: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="doctorPassword">Password</Label>
                    <Input
                      id="doctorPassword"
                      type="password"
                      value={doctorForm.password}
                      onChange={(e) => setDoctorForm(prev => ({ ...prev, password: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="department">Department</Label>
                    <Select value={doctorForm.department} onValueChange={(value) => setDoctorForm(prev => ({ ...prev, department: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select department" />
                      </SelectTrigger>
                      <SelectContent>
                        {departments.map(dept => (
                          <SelectItem key={dept._id} value={dept.name}>{dept.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="qualifications">Qualifications</Label>
                    <Input
                      id="qualifications"
                      value={doctorForm.qualifications}
                      onChange={(e) => setDoctorForm(prev => ({ ...prev, qualifications: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="experienceYears">Experience (Years)</Label>
                    <Input
                      id="experienceYears"
                      type="number"
                      value={doctorForm.experienceYears}
                      onChange={(e) => setDoctorForm(prev => ({ ...prev, experienceYears: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="doctorPhone">Phone</Label>
                    <Input
                      id="doctorPhone"
                      value={doctorForm.phone}
                      onChange={(e) => setDoctorForm(prev => ({ ...prev, phone: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="doctorAge">Age</Label>
                    <Input
                      id="doctorAge"
                      type="number"
                      value={doctorForm.age}
                      onChange={(e) => setDoctorForm(prev => ({ ...prev, age: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="doctorGender">Gender</Label>
                    <Select value={doctorForm.gender} onValueChange={(value) => setDoctorForm(prev => ({ ...prev, gender: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        {genders.map(gender => (
                          <SelectItem key={gender} value={gender}>{gender}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="doctorBloodGroup">Blood Group</Label>
                    <Select value={doctorForm.bloodGroup} onValueChange={(value) => setDoctorForm(prev => ({ ...prev, bloodGroup: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select blood group" />
                      </SelectTrigger>
                      <SelectContent>
                        {bloodGroups.map(group => (
                          <SelectItem key={group} value={group}>{group}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="doctorAddress">Address</Label>
                    <Input
                      id="doctorAddress"
                      value={doctorForm.address}
                      onChange={(e) => setDoctorForm(prev => ({ ...prev, address: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="availableTimes">Available Times</Label>
                    <Input
                      id="availableTimes"
                      value={doctorForm.availableTimes}
                      onChange={(e) => setDoctorForm(prev => ({ ...prev, availableTimes: e.target.value }))}
                      placeholder="e.g., 9AM-5PM"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <Label>Available Days</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {daysOfWeek.map(day => (
                      <Badge
                        key={day}
                        variant={doctorForm.availableDays.includes(day) ? "default" : "outline"}
                        className="cursor-pointer"
                        onClick={() => handleDayToggle(day)}
                      >
                        {day}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea
                    id="bio"
                    value={doctorForm.bio}
                    onChange={(e) => setDoctorForm(prev => ({ ...prev, bio: e.target.value }))}
                    placeholder="Brief biography..."
                  />
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={doctorForm.description}
                    onChange={(e) => setDoctorForm(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Detailed description..."
                    required
                  />
                </div>

                <Button type="submit" disabled={loading} className="w-full">
                  {loading ? 'Creating...' : 'Create Doctor'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Create Department Tab */}
        <TabsContent value="department">
          <Card>
            <CardHeader>
              <CardTitle>Create New Department</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleCreateDepartment} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="deptName">Department Name</Label>
                    <Input
                      id="deptName"
                      value={departmentForm.name}
                      onChange={(e) => setDepartmentForm(prev => ({ ...prev, name: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="headOfDepartment">Head of Department</Label>
                    <Input
                      id="headOfDepartment"
                      value={departmentForm.headOfDepartment}
                      onChange={(e) => setDepartmentForm(prev => ({ ...prev, headOfDepartment: e.target.value }))}
                      placeholder="Dr. John Doe"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={departmentForm.location}
                      onChange={(e) => setDepartmentForm(prev => ({ ...prev, location: e.target.value }))}
                      placeholder="Block A, 1st Floor, Room 101"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="deptContactNumber">Contact Number</Label>
                    <Input
                      id="deptContactNumber"
                      value={departmentForm.deptContactNumber}
                      onChange={(e) => setDepartmentForm(prev => ({ ...prev, deptContactNumber: e.target.value }))}
                      placeholder="+91 9876543210"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="deptDescription">Description</Label>
                  <Textarea
                    id="deptDescription"
                    value={departmentForm.description}
                    onChange={(e) => setDepartmentForm(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Department description..."
                    required
                  />
                </div>

                <Button type="submit" disabled={loading} className="w-full">
                  {loading ? 'Creating...' : 'Create Department'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CreateForms;
