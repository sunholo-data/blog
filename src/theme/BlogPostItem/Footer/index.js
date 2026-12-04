import React from 'react';
import Footer from '@theme-original/BlogPostItem/Footer';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import styles from './styles.module.css';

// Subscribe prompt under each full post (not on list pages). Every post stays
// free here; this only points readers at the Substack mailing list.
export default function FooterWrapper(props) {
  const {isBlogPostPage} = useBlogPost();
  return (
    <>
      {isBlogPostPage && (
        <aside className={styles.subscribe}>
          <p>
            Get new posts by email:{' '}
            <a href="https://markedmondson.substack.com/subscribe">
              subscribe on Substack
            </a>
            . It's free.
          </p>
        </aside>
      )}
      <Footer {...props} />
    </>
  );
}
