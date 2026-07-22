import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../environments/environment';


export const apiInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.url.startsWith(environment.rawgApiUrl)) {
    const clonedRequest = req.clone({
      setParams: {
        key: environment.rawgApiKey,
      }
    });
    return next(clonedRequest);
  }
  return next(req);
};
