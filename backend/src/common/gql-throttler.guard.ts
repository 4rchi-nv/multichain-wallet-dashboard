import { ExecutionContext, Injectable } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';
import { ThrottlerGuard } from '@nestjs/throttler';

/**
 * ThrottlerGuard, работающий и с HTTP, и с GraphQL.
 * В GraphQL-контексте по умолчанию request не передаётся в guard,
 * из-за чего ThrottlerGuard падает на чтении request.ip.
 * Переопределяем getRequestResponse: для GraphQL берём req/res из контекста.
 */
@Injectable()
export class GqlThrottlerGuard extends ThrottlerGuard {
  getRequestResponse(context: ExecutionContext) {
    if (context.getType<'http' | 'graphql'>() === 'http') {
      const ctx = context.switchToHttp();
      return { req: ctx.getRequest(), res: ctx.getResponse() };
    }
    const gqlCtx = GqlExecutionContext.create(context);
    const ctx = gqlCtx.getContext();
    const req = ctx.req ?? { ip: 'unknown' };
    const res = ctx.res ?? ctx.req?.res;
    return { req, res };
  }
}
