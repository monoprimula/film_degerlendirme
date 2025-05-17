import React, { useState } from 'react';
import { Comment } from '../data/sampleData';
import { MessageSquare } from 'lucide-react';

interface CommentSectionProps {
  comments: Comment[];
}

const CommentSection: React.FC<CommentSectionProps> = ({ comments: initialComments }) => {
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [newComment, setNewComment] = useState('');

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim()) {
      const comment: Comment = {
        id: `temp-${Date.now()}`,
        username: 'user',
        avatarUrl: 'https://images.pexels.com/photos/1851164/pexels-photo-1851164.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        text: newComment.trim(),
        date: new Date().toISOString().split('T')[0]
      };
      setComments([...comments, comment]);
      setNewComment('');
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 mt-8">
      <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
        <MessageSquare className="mr-2 h-5 w-5 text-red-500" />
        Yorumlar ({comments.length})
      </h3>
      
      <div className="space-y-6 mb-6">
        {comments.map((comment) => (
          <div key={comment.id} className="flex space-x-4">
            <img 
              src={comment.avatarUrl} 
              alt={comment.username} 
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="flex-1">
              <div className="flex items-center mb-1">
                <h4 className="font-medium text-gray-200">{comment.username}</h4>
                <span className="ml-2 text-xs text-gray-400">{comment.date}</span>
              </div>
              <p className="text-gray-300 text-sm">{comment.text}</p>
            </div>
          </div>
        ))}
      </div>
      
      <form onSubmit={handleAddComment} className="mt-6">
        <div className="flex flex-col space-y-4">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Yorum ekle..."
            className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
            rows={3}
          />
          <button
            type="submit"
            className="self-end bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md font-medium transition-colors duration-200"
          >
            Yorumu Gönder
          </button>
        </div>
      </form>
    </div>
  );
};

export default CommentSection;
