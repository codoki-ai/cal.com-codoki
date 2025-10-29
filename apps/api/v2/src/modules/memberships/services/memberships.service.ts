import { MembershipsRepository } from "@/modules/memberships/memberships.repository";
import { UsersService } from "@/modules/users/services/users.service";
import { UsersRepository } from "@/modules/users/users.repository";
import { Injectable } from "@nestjs/common";
import { intersectionBy } from "lodash";

@Injectable()
export class MembershipsService {
  constructor(
    private readonly membershipsRepository: MembershipsRepository,
    private readonly usersService: UsersService,
    private readonly usersRepository: UsersRepository
  ) {}

  async haveMembershipsInCommon(firstUserId: number, secondUserId: number) {
    const memberships = await this.membershipsInCommon(firstUserId, secondUserId);
    return memberships.length > 0;
  }

  async membershipsInCommon(firstUserId: number, secondUserId: number) {
    const firstUserMemberships = await this.membershipsRepository.findUserMemberships(firstUserId);
    const secondUserMemberships = await this.membershipsRepository.findUserMemberships(secondUserId);

    return intersectionBy(
      firstUserMemberships.filter((m) => m.accepted),
      secondUserMemberships.filter((m) => m.accepted),
      "teamId"
    );
  }

  async getMembershipOwnerInfo(teamId: number, userId: number) {
    const membership = await this.membershipsRepository.findMembershipByTeamAndUser(teamId, userId);
    const user = await this.usersRepository.findById(membership?.userId);
    const validatedUser = this.usersService.validateUserOrReturnDefault(user);
    return { membership, user: validatedUser };
  }
}
