import React from 'react';
import { User, Lock, Bell, Globe, Palette, CreditCard } from 'lucide-react';
import { Card, CardHeader, CardBody } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { useAuth } from '../../context/AuthContext';

export const SettingsPage: React.FC = () => {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="space-y-6 animate-fade-in bg-gradient-to-br from-green-50 to-yellow-50 p-4">
      <div>
        <h1 className="text-2xl font-bold text-green-800">Settings</h1>
        <p className="text-green-700">Manage your account preferences and settings</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Settings navigation */}
        <Card className="lg:col-span-1 bg-gradient-to-br from-green-50 to-yellow-50">
          <CardBody className="p-2">
            <nav className="space-y-1">
              <button className="flex items-center w-full px-3 py-2 text-sm font-medium text-green-800 bg-gradient-to-r from-green-100 to-yellow-100 rounded-md">
                <User size={18} className="mr-3 text-green-700" />
                Profile
              </button>

              <button className="flex items-center w-full px-3 py-2 text-sm font-medium text-green-700 hover:bg-gradient-to-r hover:from-green-100 hover:to-yellow-100 rounded-md">
                <Lock size={18} className="mr-3 text-green-600" />
                Security
              </button>

              <button className="flex items-center w-full px-3 py-2 text-sm font-medium text-green-700 hover:bg-gradient-to-r hover:from-green-100 hover:to-yellow-100 rounded-md">
                <Bell size={18} className="mr-3 text-green-600" />
                Notifications
              </button>

              <button className="flex items-center w-full px-3 py-2 text-sm font-medium text-green-700 hover:bg-gradient-to-r hover:from-green-100 hover:to-yellow-100 rounded-md">
                <Globe size={18} className="mr-3 text-green-600" />
                Language
              </button>

              <button className="flex items-center w-full px-3 py-2 text-sm font-medium text-green-700 hover:bg-gradient-to-r hover:from-green-100 hover:to-yellow-100 rounded-md">
                <Palette size={18} className="mr-3 text-green-600" />
                Appearance
              </button>

              <button className="flex items-center w-full px-3 py-2 text-sm font-medium text-green-700 hover:bg-gradient-to-r hover:from-green-100 hover:to-yellow-100 rounded-md">
                <CreditCard size={18} className="mr-3 text-green-600" />
                Billing
              </button>
            </nav>
          </CardBody>
        </Card>

        {/* Main settings content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Profile Settings */}
          <Card className="bg-gradient-to-br from-green-50 to-yellow-50">
            <CardHeader>
              <h2 className="text-lg font-medium text-green-800">Profile Settings</h2>
            </CardHeader>
            <CardBody className="space-y-6">
              <div className="flex items-center gap-6">
                <Avatar
                  src={user.avatarUrl}
                  alt={user.name}
                  size="xl"
                />

                <div>
                  <Button variant="outline" size="sm" className="bg-gradient-to-r from-green-500 to-green-600 text-white">
                    Change Photo
                  </Button>
                  <p className="mt-2 text-sm text-green-600">
                    JPG, GIF or PNG. Max size of 800K
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Full Name"
                  defaultValue={user.name}
                  className="bg-white border-green-300"
                />

                <Input
                  label="Email"
                  type="email"
                  defaultValue={user.email}
                  className="bg-white border-green-300"
                />

                <Input
                  label="Role"
                  value={user.role}
                  disabled
                  className="bg-white border-green-300"
                />

                <Input
                  label="Location"
                  defaultValue="San Francisco, CA"
                  className="bg-white border-green-300"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-green-800 mb-1">
                  Bio
                </label>
                <textarea
                  className="w-full rounded-md border-green-300 shadow-sm focus:border-green-500 focus:ring-green-500 bg-white"
                  rows={4}
                  defaultValue={user.bio}
                ></textarea>
              </div>

              <div className="flex justify-end gap-3">
                <Button variant="outline" className="bg-gradient-to-r from-green-500 to-green-600 text-white">Cancel</Button>
                <Button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700">Save Changes</Button>
              </div>
            </CardBody>
          </Card>

          {/* Security Settings */}
          <Card className="bg-gradient-to-br from-green-50 to-yellow-50">
            <CardHeader>
              <h2 className="text-lg font-medium text-green-800">Security Settings</h2>
            </CardHeader>
            <CardBody className="space-y-6">
              <div>
                <h3 className="text-sm font-medium text-green-800 mb-4">Two-Factor Authentication</h3>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-green-700">
                      Add an extra layer of security to your account
                    </p>
                    <Badge variant="error" className="mt-1 bg-gradient-to-r from-red-500 to-red-600">Not Enabled</Badge>
                  </div>
                  <Button variant="outline" className="bg-gradient-to-r from-green-500 to-green-600 text-white">Enable</Button>
                </div>
              </div>

              <div className="pt-6 border-t border-green-200">
                <h3 className="text-sm font-medium text-green-800 mb-4">Change Password</h3>
                <div className="space-y-4">
                  <Input
                    label="Current Password"
                    type="password"
                    className="bg-white border-green-300"
                  />

                  <Input
                    label="New Password"
                    type="password"
                    className="bg-white border-green-300"
                  />

                  <Input
                    label="Confirm New Password"
                    type="password"
                    className="bg-white border-green-300"
                  />

                  <div className="flex justify-end">
                    <Button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700">Update Password</Button>
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};