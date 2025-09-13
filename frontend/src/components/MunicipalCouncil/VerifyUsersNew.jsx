import React, { useState } from 'react';
import { MapPin, FileText, Image, User, Calendar, MessageSquare } from 'lucide-react';
import MunicipleNavbar from './MunicipleNavbar'

const mockListing = {
  id: '1',
  title: 'Downtown Office Parking',
  address: '123 Main Street, Colombo',
  owner: 'John Silva',
  submittedDate: '2024-08-05',
  status: 'pending',
  photoCount: 3,
  documents: [
    { id: '1', name: 'parking_license.pdf' },
    { id: '2', name: 'property_deed.pdf' }
  ]
};

function VerifyUsersNew() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [adminComment, setAdminComment] = useState('');
  const [selectedListing] = useState(mockListing);

  const filters = ['All', 'Pending', 'Approved', 'Rejected'];

  const getStatusBadgeClass = (status) => {
    switch (status.toLowerCase()) {
      case 'pending':
        return 'bg-yellow-500 text-white';
      case 'approved':
        return 'bg-green-500 text-white';
      case 'rejected':
        return 'bg-red-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const handleApprove = () => {
    console.log('Approving listing:', selectedListing.id);
    console.log('Admin comment:', adminComment);
  };

  const handleReject = () => {
    console.log('Rejecting listing:', selectedListing.id);
    console.log('Admin comment:', adminComment);
  };

  const handleViewDocument = (documentName) => {
    console.log('Viewing document:', documentName);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <MunicipleNavbar />
      <div className="max-w-6xl mx-auto m-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Verify Listings</h1>
          <p className="text-gray-600">Review and approve parking spot submissions.</p>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-3 mb-8">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-200 ${
                activeFilter === filter
                  ? 'bg-green-600 text-white shadow-md'
                  : 'bg-green-100 text-green-700 hover:bg-green-200'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Listing Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
          {/* Header with Title and Status */}
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                {selectedListing.title}
              </h2>
              
              {/* Location */}
              <div className="flex items-center text-gray-600 mb-2">
                <MapPin className="h-4 w-4 mr-2" />
                <span>{selectedListing.address}</span>
              </div>
              
              {/* Owner and Date */}
              <div className="flex items-center text-gray-500 text-sm">
                <User className="h-4 w-4 mr-1" />
                <span className="mr-4">Owner: {selectedListing.owner}</span>
                <span className="mr-1">•</span>
                <Calendar className="h-4 w-4 mr-1 ml-3" />
                <span>Submitted: {selectedListing.submittedDate}</span>
              </div>
            </div>
            
            {/* Status Badge */}
            <span className={`px-4 py-2 rounded-full text-sm font-medium capitalize ${getStatusBadgeClass(selectedListing.status)}`}>
              {selectedListing.status}
            </span>
          </div>

          {/* Uploaded Photos Section */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <Image className="h-5 w-5 mr-2 text-gray-700" />
              <h3 className="text-lg font-semibold text-gray-900">
                Uploaded Photos ({selectedListing.photoCount})
              </h3>
            </div>
            
            <div className="flex gap-4">
              {Array.from({ length: selectedListing.photoCount }, (_, index) => (
                <div key={index} className="w-24 h-24 bg-gray-200 rounded-lg flex items-center justify-center border-2 border-gray-300 hover:border-gray-400 transition-colors cursor-pointer">
                  <div className="text-center">
                    <Image className="h-6 w-6 mx-auto mb-1 text-gray-600" />
                    <span className="text-xs text-gray-600 font-medium">+</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Documents Section */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <FileText className="h-5 w-5 mr-2 text-gray-700" />
              <h3 className="text-lg font-semibold text-gray-900">
                Documents ({selectedListing.documents.length})
              </h3>
            </div>
            
            <div className="space-y-3">
              {selectedListing.documents.map((doc) => (
                <div key={doc.id} className="flex items-center justify-between p-4 bg-gray-100 rounded-lg">
                  <div className="flex items-center">
                    <FileText className="h-5 w-5 mr-3 text-gray-600" />
                    <span className="text-gray-900 font-medium">{doc.name}</span>
                  </div>
                  <button
                    onClick={() => handleViewDocument(doc.name)}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                  >
                    View
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Admin Comments Section */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <MessageSquare className="h-5 w-5 mr-2 text-gray-700" />
              <h3 className="text-lg font-semibold text-gray-900">Admin Comments</h3>
            </div>
            
            <textarea
              value={adminComment}
              onChange={(e) => setAdminComment(e.target.value)}
              placeholder="Add your feedback or comments here..."
              className="w-full h-32 p-4 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              onClick={handleApprove}
              className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold shadow-md hover:shadow-lg"
            >
              Approve
            </button>
            <button
              onClick={handleReject}
              className="px-8 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold shadow-md hover:shadow-lg"
            >
              Reject
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VerifyUsersNew;