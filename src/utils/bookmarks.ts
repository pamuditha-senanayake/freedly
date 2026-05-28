import { SupabaseClient } from '@supabase/supabase-js';
import { slugify } from '@/lib/utils';

export interface ArticleData {
  title: string;
  summary: string;
  link: string;
  category: string;
  thumbnail?: string | null;
  published?: string;
}

export async function checkIsBookmarked(title: string, supabase: SupabaseClient): Promise<boolean> {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return false;

    const slug = slugify(title);
    const { data: article } = await supabase
      .from('articles')
      .select('id')
      .eq('slug', slug)
      .maybeSingle();

    if (!article) return false;

    const { data: bookmark } = await supabase
      .from('bookmarks')
      .select('*')
      .eq('user_id', user.id)
      .eq('article_id', article.id)
      .maybeSingle();

    return !!bookmark;
  } catch (error) {
    console.error('Error checking bookmark status:', error);
    return false;
  }
}

export async function toggleBookmark(articleData: ArticleData, supabase: SupabaseClient): Promise<boolean | null> {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null; // Not authenticated

    const slug = slugify(articleData.title);
    let { data: article } = await supabase
      .from('articles')
      .select('id')
      .eq('slug', slug)
      .maybeSingle();

    let articleId = article?.id;

    if (!articleId) {
      // Find or insert category
      let categoryId = null;
      if (articleData.category) {
        const catSlug = slugify(articleData.category);
        const { data: catData } = await supabase
          .from('categories')
          .select('id')
          .eq('slug', catSlug)
          .maybeSingle();

        if (catData) {
          categoryId = catData.id;
        } else {
          const { data: newCat, error: catError } = await supabase
            .from('categories')
            .insert({ name: articleData.category, slug: catSlug })
            .select('id')
            .single();
          
          if (!catError && newCat) {
            categoryId = newCat.id;
          }
        }
      }

      // Parse pub date
      let pubDate = new Date().toISOString();
      if (articleData.published) {
        try {
          const parsed = Date.parse(articleData.published);
          if (!isNaN(parsed)) {
            pubDate = new Date(parsed).toISOString();
          }
        } catch (_) {}
      }

      // Insert article
      const { data: newArticle, error: artError } = await supabase
        .from('articles')
        .insert({
          title: articleData.title,
          slug,
          summary: articleData.summary,
          content: articleData.summary,
          url: articleData.link,
          image_url: articleData.thumbnail,
          category_id: categoryId,
          published_at: pubDate
        })
        .select('id')
        .single();

      if (artError || !newArticle) {
        throw artError || new Error('Failed to insert article metadata');
      }
      articleId = newArticle.id;
    }

    // Toggle bookmark join record
    const { data: bookmark } = await supabase
      .from('bookmarks')
      .select('*')
      .eq('user_id', user.id)
      .eq('article_id', articleId)
      .maybeSingle();

    if (bookmark) {
      const { error: deleteError } = await supabase
        .from('bookmarks')
        .delete()
        .eq('user_id', user.id)
        .eq('article_id', articleId);

      if (deleteError) throw deleteError;
      return false; // Removed bookmark
    } else {
      const { error: insertError } = await supabase
        .from('bookmarks')
        .insert({
          user_id: user.id,
          article_id: articleId
        });

      if (insertError) throw insertError;
      return true; // Added bookmark
    }
  } catch (error) {
    console.error('Error toggling bookmark:', error);
    throw error;
  }
}
