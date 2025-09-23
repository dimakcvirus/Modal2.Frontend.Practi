import { setPostData } from './set-post-data';
import { updatePost } from '../bff/api';

export  const savePostAsync = (requestServer, newPostData) => async(dispatch)=> {
  const response = await requestServer('savePost', newPostData).then((updatePost)=>{
        dispatch(setPostData(updatePost.res))
    })
    return response
}
