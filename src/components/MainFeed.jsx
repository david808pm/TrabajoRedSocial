import StatusInput from './StatusInput';
import Post from './Post';

export default function MainFeed() {
  const posts = [
    {
      avatar: 'https://www.w3schools.com/w3images/avatar2.png',
      author: 'John Doe',
      time: '1 min',
      content:
        'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      images: [
        { src: 'https://www.w3schools.com/w3images/lights.jpg', alt: 'Northern Lights' },
        { src: 'https://www.w3schools.com/w3images/nature.jpg', alt: 'Nature' },
      ],
    },
    {
      avatar: 'https://www.w3schools.com/w3images/avatar5.png',
      author: 'Jane Doe',
      time: '16 min',
      content:
        'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      images: [],
    },
    {
      avatar: 'https://www.w3schools.com/w3images/avatar6.png',
      author: 'Angie Jane',
      time: '32 min',
      content:
        'Have you seen this? Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      images: [{ src: 'https://www.w3schools.com/w3images/nature.jpg', alt: 'Nature' }],
    },
  ];

  return (
    <div className="w3-col m7">
      <StatusInput />

      {posts.map((post, index) => (
        <Post
          key={index}
          avatar={post.avatar}
          author={post.author}
          time={post.time}
          content={post.content}
          images={post.images}
          showImages={post.images.length > 0}
        />
      ))}
    </div>
  );
}
