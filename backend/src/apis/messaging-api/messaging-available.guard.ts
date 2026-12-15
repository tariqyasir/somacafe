import {
  CanActivate,
  Injectable,
  ServiceUnavailableException,
} from '@nestjs/common';
import { MessagingApiService } from './messaging-api.service';

@Injectable()
export class MessagingAvailableGuard implements CanActivate {
  constructor(private readonly messaging: MessagingApiService) {}

  canActivate(): boolean {
    if (!this.messaging.isAvailable()) {
      throw new ServiceUnavailableException(
        'Direct messaging is unavailable: RethinkDB is not reachable',
      );
    }
    return true;
  }
}
