import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({
  cors: { origin: '*' },
})
export class SalaryMessaoudiZainebGateway {
  @WebSocketServer()
  server: Server;

  alertHighSalary(employeeName: string, salary: number) {
    this.server.emit('highSalaryAlert', {
      message: `${employeeName} has a salary that exceed ${salary}dt`,
    });
  }
}
