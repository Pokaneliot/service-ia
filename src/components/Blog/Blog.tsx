import './Blog.css';

const blogPosts = [
  {
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=340&fit=crop&auto=format&q=80',
    category: 'Tips & Tricks',
    title: 'How to Make Landing Pages Optimized for Performance',
    excerpt:
      'A lander is a crucial part of any performance marketing campaign. But with more web users sticking…',
    alt: 'Landing pages',
  },
  {
    image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=600&h=340&fit=crop&auto=format&q=80',
    category: 'Case Study',
    title: 'Case Study: Why Adextrem Moved From a Legacy Tracker',
    excerpt:
      "In this case study, you'll learn about AdExtrem and their business needs. Discover how…",
    alt: 'Case study',
  },
  {
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=340&fit=crop&auto=format&q=80',
    category: 'Tips & Tricks',
    title: 'How to Improve Banner Ads Campaigns in 2024',
    excerpt:
      'Back in the early days of the internet, advertising was a lot simpler affair than today…',
    alt: 'Banner ads',
  },
  {
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&h=340&fit=crop&auto=format&q=80',
    category: 'Beginners',
    title: 'Online Video Ads: Notable Trends to Watch',
    excerpt:
      'There is no faster growing advertising format in the world than online video. As a marketer…',
    alt: 'Video ads',
  },
];

const Blog = () => {
  return (
    <section id="blog">
      <div className="container">
        <div className="blog-header reveal">
          <div>
            <div className="section-eyebrow">◆ Resources</div>
            <h2>Blog</h2>
          </div>
          <a href="#" className="btn-outline">
            VIEW ALL ARTICLES →
          </a>
        </div>
        <div className="blog-grid stagger">
          {blogPosts.map((post, index) => (
            <div key={index} className="blog-card">
              <div className="blog-img-wrap">
                <img className="blog-img" src={post.image} alt={post.alt} loading="lazy" />
              </div>
              <div className="blog-body">
                <div className="blog-cat">{post.category}</div>
                <h4>{post.title}</h4>
                <p>{post.excerpt}</p>
                <a href="#" className="read-more">
                  Read More →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
