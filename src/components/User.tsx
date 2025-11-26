'use client'

import { usePosts, useUsers } from "@/hooks/useApi";
import { type User } from "@/lib/api";
import Image from "next/image";
import { useTranslations } from 'next-intl';

export default function User() {
  const t = useTranslations('user');
  const { data: users, isLoading: usersLoading, error: usersError } = useUsers()
  const { data: posts, isLoading: postsLoading, error: postsError } = usePosts()
  
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {Array.from({ length: 20 }).map((_, index) => (
          <div key={index} className="h-10 bg-gray-200">
            <Image src={'/sample_17_default.png'} alt="Random Image" width={200} height={300} />
          </div>
        ))}
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-900">
          {t('title')}
        </h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* User list */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">{t('userList')}</h2>
            
            {usersLoading && (
              <div className="flex justify-center items-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                <span className="ml-2 text-gray-600">{t('loading')}</span>
              </div>
            )}
            
            {usersError && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                {t('errorPrefix')} {usersError.message}
              </div>
            )}
            
            {users && (
              <div className="space-y-3">
                {users.slice(0, 5).map((user) => (
                  <div key={user.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                    <h3 className="font-semibold text-lg text-gray-900">{user.name}</h3>
                    <p className="text-gray-600">@{user.username}</p>
                    <p className="text-gray-600">{user.email}</p>
                    <p className="text-sm text-gray-500">{user.company.name}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Post list */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">{t('recentPosts')}</h2>
            
            {postsLoading && (
              <div className="flex justify-center items-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
                <span className="ml-2 text-gray-600">{t('loading')}</span>
              </div>
            )}
            
            {postsError && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                {t('errorPrefix')} {postsError.message}
              </div>
            )}
            
            {posts && (
              <div className="space-y-4">
                {posts.slice(0, 5).map((post) => (
                  <div key={post.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                    <h3 className="font-semibold text-lg text-gray-900 mb-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-3">
                      {post.body}
                    </p>
                    <p className="text-xs text-gray-400 mt-2">
                      {t('authorId')} {post.userId}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Status information */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">{t('tanstackQueryStatus')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold text-blue-800">{t('userData')}</h3>
              <p className="text-sm text-blue-600">
                {t('status')} {usersLoading ? t('statusLoading') : usersError ? t('statusError') : t('statusSuccess')}
              </p>
              <p className="text-sm text-blue-600">
                {t('dataCount')} {users?.length || 0}{t('count')}
              </p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-semibold text-green-800">{t('postData')}</h3>
              <p className="text-sm text-green-600">
                {t('status')} {postsLoading ? t('statusLoading') : postsError ? t('statusError') : t('statusSuccess')}
              </p>
              <p className="text-sm text-green-600">
                {t('dataCount')} {posts?.length || 0}{t('count')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}