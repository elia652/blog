'use client';
import SubsTable from '@/public/Components/admin/SubsTable';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

const page = () => {
  const [emails, setEmails] = useState([]);
  const fetchEmails = async () => {
    const response = await axios.get('/api/email');
    setEmails(response.data.emails);
  };
  const deleteEmails = async (mongoId) => {
    const response = await axios.delete('/api/email', {
      params: {
        id: mongoId,
      },
    });
    if (response.data.success) {
      toast.success(response.data.message);
      fetchEmails();
    } else {
      toast.error('Error');
    }
  };
  useEffect(() => {
    fetchEmails();
  }, []);
  return (
    <div className="flex-1 pt-5 px-5 sm:pt-12 sm:pl-16">
      <h1>All Subscription</h1>
      <div className="max-w-[600px] relative h-[80vh] overflow-x-auto mt-4 border border-gray-400">
        <table className="w-full text-sm text-gray-500">
          <thead className="text-xs text-left text-gray-700 uppercase bg-gray-400">
            <tr>
              <th className="px-6 py-3">Email subscription</th>
              <th scope="col" className=" hidden sm:block px-6 py-3">
                Date
              </th>
              <th scope="col" className="px-6 py-3">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {emails.map((email, index) => (
              <SubsTable
                deleteEmail={deleteEmails}
                key={index}
                mongoId={email._id}
                email={email.email}
                date={email.date}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default page;
