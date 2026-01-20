import { Component, signal, OnInit, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { initFlowbite } from 'flowbite';
import { NgApexchartsModule, ChartComponent, ApexAxisChartSeries, ApexChart, ApexXAxis, ApexYAxis, ApexStroke, ApexDataLabels, ApexFill, ApexGrid, ApexTooltip, ApexLegend } from 'ng-apexcharts';
import { CommonModule } from '@angular/common';

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  yaxis: ApexYAxis;
  stroke: ApexStroke;
  dataLabels: ApexDataLabels;
  fill: ApexFill;
  grid: ApexGrid;
  tooltip: ApexTooltip;
  legend: ApexLegend;
};

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgApexchartsModule,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
   @ViewChild('chart') chart!: ChartComponent;
  public chartOptions!: ChartOptions;

  protected readonly title = signal('dash');
   ngOnInit(): void {
    initFlowbite();
    this.chartOptions = {
      series: [
        {
          name: 'Visitors',
          data: [180, 51, 60, 38, 88, 50, 40, 52, 88, 80, 60, 70]
        }
      ],
      chart: {
        type: 'area',
        height: 300,
        toolbar: { show: false },
        zoom: { enabled: false }
      },
      xaxis: {
        categories: [
          '25 Jan 2023','26 Jan 2023','27 Jan 2023','28 Jan 2023','29 Jan 2023',
          '30 Jan 2023','31 Jan 2023','1 Feb 2023','2 Feb 2023','3 Feb 2023','4 Feb 2023','5 Feb 2023'
        ]
      },
      yaxis: {},
      stroke: { curve: 'straight', width: 2 },
      dataLabels: { enabled: false },
      fill: { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.1, opacityTo: 0.8 } },
      grid: { strokeDashArray: 2 },
      tooltip: {},
      legend: {}
    };
  
   }
 // Sidebar is open by default
  sidebarOpen = true;

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }
  
}
