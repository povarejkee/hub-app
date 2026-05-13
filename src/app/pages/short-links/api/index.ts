import { PostRequest, usePost } from '@noda-lib/utils/http';
import { IGenerateTestLink } from '@page/short-links/interfaces';

export class ShortLinksApiHub {
  public generateTestCardLink$: PostRequest<void, IGenerateTestLink> = usePost({
    url: '@/short-links/test',
  });
}
