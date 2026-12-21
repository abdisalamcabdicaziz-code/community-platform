import { Body, Controller, Get, Param, Post, Query, Req, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "../../core/auth/jwt-auth.guard";
import { CreateEventDto } from "./dto/create-event.dto";
import { EventsService } from "./events.service";

@Controller("events")
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() dto: CreateEventDto, @Req() req: { user?: { id?: string } }) {
    return this.eventsService.create(dto, req.user?.id ?? "dev-user");
  }

  @Get()
  list(@Query("community") communityId?: string) {
    return this.eventsService.listUpcoming(communityId);
  }

  @Get(":id")
  getOne(@Param("id") id: string) {
    return this.eventsService.findOne(id);
  }

  @UseGuards(JwtAuthGuard)
  @Post(":id/rsvp")
  rsvp(@Param("id") id: string, @Req() req: { user?: { id?: string } }) {
    return this.eventsService.rsvp(id, req.user?.id ?? "dev-user");
  }

  @UseGuards(JwtAuthGuard)
  @Post(":id/cancel")
  cancel(@Param("id") id: string, @Req() req: { user?: { id?: string } }) {
    return this.eventsService.cancel(id, req.user?.id ?? "dev-user");
  }
}
