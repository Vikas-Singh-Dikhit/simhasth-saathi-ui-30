import React, { useState, useMemo, useCallback, memo } from 'react';
import { 
  Bell, 
  AlertTriangle, 
  Users, 
  MapPin, 
  Shield, 
  Clock,
  ArrowLeft,
  Check,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { motion, AnimatePresence } from 'framer-motion';

interface Notification {
  id: string;
  type: 'sos' | 'group' | 'geofence' | 'system' | 'safety';
  title: string;
  message: string;
  time: string;
  isRead: boolean;
  priority: 'high' | 'medium' | 'low';
  actionRequired?: boolean;
}

const getNotificationIcon = (type: string) => {
  switch (type) {
    case 'sos': return AlertTriangle;
    case 'group': return Users;
    case 'geofence': return MapPin;
    case 'safety': return Shield;
    case 'system': return Bell;
    default: return Bell;
  }
};

const getNotificationColor = (type: string, priority: string) => {
  if (priority === 'high') return 'text-destructive';
  if (type === 'safety') return 'text-sky-blue';
  if (type === 'group') return 'text-success';
  return 'text-primary';
};

const NotificationsScreen = () => {
  const initialNotifications = useMemo<Notification[]>(() => ([
    {
      id: '1',
      type: 'sos',
      title: 'SOS अलर्ट भेजा गया',
      message: 'आपका आपातकालीन अलर्ट सफलतापूर्वक सभी समूह सदस्यों को भेजा गया है',
      time: '5 मिनट पहले',
      isRead: false,
      priority: 'high'
    },
    {
      id: '2',
      type: 'geofence',
      title: 'सुरक्षित क्षेत्र चेतावनी',
      message: 'अर्जुन सुरक्षित क्षेत्र से बाहर चले गए हैं',
      time: '15 मिनट पहले',
      isRead: false,
      priority: 'high',
      actionRequired: true
    },
    {
      id: '3',
      type: 'group',
      title: 'नया सदस्य जुड़ा',
      message: 'प्रिया शर्मा आपके समूह में शामिल हो गई है',
      time: '2 घंटे पहले',
      isRead: true,
      priority: 'medium'
    },
    {
      id: '4',
      type: 'safety',
      title: 'सुरक्षा अपडेट',
      message: 'आज शाम 6 बजे के बाद मुख्य घाट पर ज्यादा भीड़ की संभावना है',
      time: '4 घंटे पहले',
      isRead: true,
      priority: 'medium'
    },
    {
      id: '5',
      type: 'system',
      title: 'ऐप अपडेट',
      message: 'नई सुविधाओं के साथ ऐप का नया वर्जन उपलब्ध है',
      time: '1 दिन पहले',
      isRead: false,
      priority: 'low'
    }
  ]), []);
  const [notifications, setNotifications] = useState<Notification[]>(() => initialNotifications);

  const markAsRead = useCallback((id: string) => {
    setNotifications(prev => prev.map(notif => notif.id === id ? { ...notif, isRead: true } : notif));
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications(prev => prev.map(notif => ({ ...notif, isRead: true })));
  }, []);

  const deleteNotification = useCallback((id: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  }, []);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const goBack = useCallback(() => {
    window.history.back();
  }, []);

  return (
    <div className="min-h-screen-safe bg-gradient-to-br from-background via-muted/20 to-background">
      <div className="container-mobile sm:container-tablet lg:container-desktop space-y-4 sm:space-y-6 py-4 sm:py-6">
        {/* Enhanced Header with Gradient */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl bg-gradient-primary text-white p-6 sm:p-8 shadow-elegant"
        >
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                  <Bell className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <h1 className="text-responsive-xl font-bold font-heading">सूचनाएं</h1>
              </div>
              {unreadCount > 0 && (
                <p className="text-white/90 text-responsive-sm font-medium">
                  {unreadCount} नई सूचनाएं
                </p>
              )}
            </div>
            {unreadCount > 0 && (
              <Button 
                variant="secondary" 
                size="sm" 
                onClick={markAllAsRead}
                className="bg-white/20 border-white/30 text-white hover:bg-white/30 shadow-soft"
              >
                <Check className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                <span className="text-xs sm:text-sm font-medium">सभी पढ़े</span>
              </Button>
            )}
          </div>
        </motion.div>

        {/* Notifications List */}
        {notifications.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16 sm:py-20"
          >
            <div className="relative inline-block mb-6">
              <div className="absolute inset-0 bg-primary/10 rounded-full blur-2xl"></div>
              <Bell className="relative h-16 w-16 sm:h-20 sm:w-20 text-muted-foreground/40 mx-auto" />
            </div>
            <h3 className="text-responsive-lg font-bold text-foreground mb-2 font-heading">कोई सूचना नहीं</h3>
            <p className="text-responsive-sm text-muted-foreground max-w-sm mx-auto">अभी तक कोई नई सूचना नहीं आई है</p>
          </motion.div>
        ) : (
          <div className="space-y-3 sm:space-y-4">
            <AnimatePresence>
              {notifications.map((notification, index) => {
                const Icon = getNotificationIcon(notification.type);
                const iconColor = getNotificationColor(notification.type, notification.priority);
                
                return (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card 
                      className={`cursor-pointer transition-all duration-200 hover:shadow-elegant hover:scale-[1.01] card-interactive ${
                        !notification.isRead 
                          ? 'border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-transparent shadow-medium' 
                          : 'border-card-border shadow-soft'
                      }`}
                      onClick={() => markAsRead(notification.id)}
                    >
                      <CardContent className="p-4 sm:p-5">
                        <div className="flex items-start gap-3 sm:gap-4">
                          <div className={`p-2.5 sm:p-3 rounded-xl ${
                            notification.priority === 'high' ? 'bg-gradient-danger' :
                            notification.type === 'safety' ? 'bg-gradient-secondary' :
                            notification.type === 'group' ? 'bg-gradient-success' :
                            'bg-gradient-card'
                          } shadow-soft`}>
                            <Icon className={`h-4 w-4 sm:h-5 sm:w-5 ${
                              notification.priority === 'high' || notification.type === 'safety' || notification.type === 'group'
                                ? 'text-white'
                                : iconColor
                            }`} />
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between mb-2">
                              <h3 className={`font-semibold text-responsive-sm ${!notification.isRead ? 'text-foreground' : 'text-muted-foreground'}`}>
                                {notification.title}
                              </h3>
                              <div className="flex items-center gap-2 ml-2">
                                {notification.priority === 'high' && (
                                  <Badge variant="destructive" className="text-xs px-2 py-0.5 shadow-soft">तुरंत</Badge>
                                )}
                                {!notification.isRead && (
                                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse shadow-glow" />
                                )}
                              </div>
                            </div>
                            
                            <p className={`text-responsive-xs mb-3 leading-relaxed ${!notification.isRead ? 'text-foreground/80' : 'text-muted-foreground'}`}>
                              {notification.message}
                            </p>
                            
                            <div className="flex items-center justify-between flex-wrap gap-2">
                              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                <Clock className="h-3 w-3" />
                                <span>{notification.time}</span>
                              </div>
                              
                              <div className="flex items-center gap-2">
                                {notification.actionRequired && (
                                  <Button 
                                    size="sm" 
                                    variant="outline" 
                                    className="h-7 text-xs px-3 hover:bg-primary hover:text-primary-foreground transition-colors"
                                  >
                                    कार्रवाई करें
                                  </Button>
                                )}
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  className="h-7 w-7 p-0 hover:bg-destructive/10 hover:text-destructive transition-colors"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    deleteNotification(notification.id);
                                  }}
                                >
                                  <X className="h-3.5 w-3.5" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}

        {/* Enhanced Quick Actions */}
        {notifications.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="bg-gradient-card border-2 border-card-border shadow-elegant">
              <CardContent className="p-4 sm:p-5">
                <div className="grid grid-cols-2 gap-3">
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="h-12 font-medium hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-200"
                    onClick={markAllAsRead}
                    disabled={unreadCount === 0}
                  >
                    <Check className="h-4 w-4 mr-2" />
                    सभी पढ़े
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="h-12 font-medium hover:bg-destructive hover:text-destructive-foreground hover:border-destructive transition-all duration-200"
                    onClick={() => setNotifications([])}
                  >
                    <X className="h-4 w-4 mr-2" />
                    सभी साफ़ करें
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default memo(NotificationsScreen);