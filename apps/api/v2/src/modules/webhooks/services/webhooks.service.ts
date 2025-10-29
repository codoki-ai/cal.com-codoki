import { UpdateWebhookInputDto } from "@/modules/webhooks/inputs/webhook.input";
import { WebhooksRepository } from "@/modules/webhooks/webhooks.repository";
import { Injectable, NotFoundException } from "@nestjs/common";

@Injectable()
export class WebhooksService {
  constructor(private readonly webhooksRepository: WebhooksRepository) {}

  async updateWebhook(webhookId: string, body: UpdateWebhookInputDto) {
    return this.webhooksRepository.updateWebhook(webhookId, body);
  }

  async getWebhookById(webhookId: string) {
    const webhook = await this.webhooksRepository.getWebhookById(webhookId);
    return webhook;
  }

  async deleteWebhook(webhookId: string) {
    return this.webhooksRepository.deleteWebhook(webhookId);
  }
}
